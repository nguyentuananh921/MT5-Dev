//+------------------------------------------------------------------+
//|                                          ArrowBufferWriter.mqh   |
//|                                       https://www.mql5.com       |
//+------------------------------------------------------------------+
#property copyright "Adedayo Gbadebo"
#property link      "https://www.mql5.com"
#property strict

//--- Three-way contract anchor: this constant, the number of columns
//--- actually written by CArrowTickBridge::WriteBatch(), and the
//--- column_count field decoded on the Python side must all agree.
//--- A mismatch is treated as fatal at OnInit() and the EA refuses to run.
#define ARROW_TICK_COLUMNS   6

//--- Arrow C Data Interface format codes for our six columns, in
//--- strict physical order. 'l' = int64, 'g' = float64 (double).
//--- time_msc | bid | ask | last | volume_real | flags
static const string ArrowColumnNames[ARROW_TICK_COLUMNS] =
  {
   "time_msc","bid","ask","last","volume_real","flags"
  };
static const string ArrowColumnFormats[ARROW_TICK_COLUMNS] =
  {
   "l","g","g","g","g","l"
  };
//--- 1 = int64 physical storage, 0 = float64 physical storage
static const int ArrowColumnIsInt64[ARROW_TICK_COLUMNS] =
  {
   1,0,0,0,0,1
  };

#define ARROW_HEADER_SIZE     64
#define ARROW_ELEM_SIZE       8      // every column is stored as an 8-byte word
#define ARROW_ALIGN           64     // Arrow spec: buffers padded to 64-byte boundaries

//+------------------------------------------------------------------+
//| Fixed 64-byte slot header. Field order and sizes are frozen -    |
//| the Python reader decodes this with a matching struct.Struct     |
//| format string, so do not reorder fields without updating both    |
//| sides.                                                            |
//+------------------------------------------------------------------+
#pragma pack(push,1)
struct ArrowSlotHeader
  {
   long           generation;            // 8  odd = write in progress, even = stable
   long           batch_seq;             // 8  monotonically increasing batch id
   int            tick_count;            // 4  ticks actually populated this batch
   int            column_count;          // 4  must equal ARROW_TICK_COLUMNS
   long           write_timestamp_msc;   // 8  EA-side wall clock at publish time
   int            capacity;              // 4  max ticks this slot can hold
   int            reserved0;             // 4
   uchar          reserved1[24];         // 24 padding out to 64 bytes total
  };
#pragma pack(pop)

//+------------------------------------------------------------------+
//| WinAPI imports - memory-mapped file plumbing.                    |
//+------------------------------------------------------------------+
#import "kernel32.dll"
long   CreateFileMappingW(long hFile,long lpAttr,uint flProtect,uint dwMaxSizeHigh,uint dwMaxSizeLow,string lpName);
long   OpenFileMappingW(uint dwDesiredAccess,int bInheritHandle,string lpName);
long   MapViewOfFile(long hFileMappingObject,uint dwDesiredAccess,uint dwFileOffsetHigh,uint dwFileOffsetLow,ulong dwNumberOfBytesToMap);
int    UnmapViewOfFile(long lpBaseAddress);
int    CloseHandle(long hObject);
void   RtlMoveMemory(long Destination,uchar &Source[],ulong Length);
void   RtlMoveMemory(uchar &Destination[],long Source,ulong Length);
int    GetLastError(void);
#import

#define INVALID_HANDLE_VALUE_L   -1
#define PAGE_READWRITE           0x04
#define FILE_MAP_ALL_ACCESS      0xF001F

//+------------------------------------------------------------------+
//| CArrowTickBridge                                                 |
//| Owns a double-buffered, Arrow-columnar shared memory region and  |
//| publishes tick batches into it with seqlock-style consistency.   |
//+------------------------------------------------------------------+
class CArrowTickBridge
  {
private:
   long              m_hMapping;
   long              m_pBase;
   int               m_capacity;         // max ticks per slot
   int               m_validityBytes;    // per-column, 64-byte aligned
   int               m_dataBytes;        // per-column, 64-byte aligned
   int               m_columnBlockBytes; // validityBytes + dataBytes
   int               m_slotSize;         // header + columns
   ulong             m_totalSize;        // 2 * slotSize
   long              m_generation;       // local mirror, always even when idle
   long              m_batchSeq;
   int               m_activeSlot;       // 0 or 1 - slot most recently published

   int  Align64(const int nbytes) const
     {
      return (int)(((nbytes + ARROW_ALIGN - 1) / ARROW_ALIGN) * ARROW_ALIGN);
     }

   template<typename T>
   void PackValue(uchar &buf[],const int offset,T value)
     {
      uchar tmp[];
      StructToCharArray(value,tmp);
      ArrayCopy(buf,tmp,offset,0,ArraySize(tmp));
     }

   void PackHeader(uchar &buf[],const int offset,const ArrowSlotHeader &hdr)
     {
      uchar tmp[];
      StructToCharArray(hdr,tmp);
      ArrayCopy(buf,tmp,offset,0,ArraySize(tmp));
     }

   long SlotOffset(const int slotIndex) const
     {
      return (long)slotIndex * (long)m_slotSize;
     }

public:
                     CArrowTickBridge(void)
     {
      m_hMapping=0; m_pBase=0; m_capacity=0;
      m_generation=0; m_batchSeq=0; m_activeSlot=0;
     }
                    ~CArrowTickBridge(void) { Deinit(); }

   //--- Validates the compile-time / runtime contract before touching WinAPI at all.
   bool ContractOk(string &reason)
     {
      if(ArraySize(ArrowColumnNames)!=ARROW_TICK_COLUMNS ||
         ArraySize(ArrowColumnFormats)!=ARROW_TICK_COLUMNS ||
         ArraySize(ArrowColumnIsInt64)!=ARROW_TICK_COLUMNS)
        {
         reason=StringFormat("Column metadata length mismatch vs ARROW_TICK_COLUMNS=%d",ARROW_TICK_COLUMNS);
         return(false);
        }
      return(true);
     }

   bool Init(const string mappingName,const int capacityTicks)
     {
      string reason;
      if(!ContractOk(reason))
        {
         PrintFormat("ArrowTickBridge contract violation: %s",reason);
         return(false);
        }

      m_capacity        = capacityTicks;
      m_validityBytes   = Align64((m_capacity+7)/8);
      m_dataBytes       = Align64(m_capacity*ARROW_ELEM_SIZE);
      m_columnBlockBytes= m_validityBytes+m_dataBytes;
      m_slotSize        = ARROW_HEADER_SIZE + ARROW_TICK_COLUMNS*m_columnBlockBytes;
      m_totalSize       = (ulong)m_slotSize*2;

      m_hMapping=CreateFileMappingW(INVALID_HANDLE_VALUE_L,0,PAGE_READWRITE,
                                     (uint)(m_totalSize>>32),(uint)(m_totalSize & 0xFFFFFFFF),
                                     mappingName);
      if(m_hMapping==0)
        {
         PrintFormat("CreateFileMappingW failed, GetLastError=%d",GetLastError());
         return(false);
        }

      m_pBase=MapViewOfFile(m_hMapping,FILE_MAP_ALL_ACCESS,0,0,m_totalSize);
      if(m_pBase==0)
        {
         PrintFormat("MapViewOfFile failed, GetLastError=%d",GetLastError());
         CloseHandle(m_hMapping);
         m_hMapping=0;
         return(false);
        }

      //--- publish the layout constants as generation 0 / empty slots so the
      //--- reader can size its own view before any tick data exists.
      ArrowSlotHeader empty;
      ZeroMemory(empty);
      empty.column_count=ARROW_TICK_COLUMNS;
      empty.capacity=m_capacity;
      empty.generation=0;
      for(int s=0; s<2; s++)
        {
         uchar hb[];
         ArrayResize(hb,ARROW_HEADER_SIZE);
         ArrayInitialize(hb,0);
         PackHeader(hb,0,empty);
         RtlMoveMemory(m_pBase+SlotOffset(s),hb,ARROW_HEADER_SIZE);
        }

      PrintFormat("ArrowTickBridge initialised: capacity=%d slot_size=%d total=%I64u bytes (%s)",
                  m_capacity,m_slotSize,m_totalSize,mappingName);
      return(true);
     }

   //--- Publishes a batch of ticks into the currently-inactive slot, then
   //--- flips the active slot via the seqlock generation counter.
   //--- Odd generation = write in progress (reader must retry),
   //--- even generation = stable and safe to read.
   bool WriteBatch(const MqlTick &ticks[],const int count)
     {
      if(m_pBase==0 || count<=0)
         return(false);

      int n = (count>m_capacity) ? m_capacity : count;
      int targetSlot = 1-m_activeSlot;   // write into the slot NOT currently being read
      long offset = SlotOffset(targetSlot);

      m_batchSeq++;
      long writeGen = m_generation+1;    // odd -> write in progress
      if(writeGen % 2==0) writeGen++;

      //--- 1) mark slot as "being written" immediately so a reader that is
      //---    mid-poll on this slot backs off.
      ArrowSlotHeader hdr;
      ZeroMemory(hdr);
      hdr.generation=writeGen;
      hdr.batch_seq=m_batchSeq;
      hdr.tick_count=n;
      hdr.column_count=ARROW_TICK_COLUMNS;
      hdr.write_timestamp_msc=(long)GetTickCount64();
      hdr.capacity=m_capacity;

      uchar hb[];
      ArrayResize(hb,ARROW_HEADER_SIZE);
      ArrayInitialize(hb,0);
      PackHeader(hb,0,hdr);
      RtlMoveMemory(m_pBase+offset,hb,ARROW_HEADER_SIZE);

      //--- 2) write each column's validity bitmap + data buffer.
      int colBase = ARROW_HEADER_SIZE;
      for(int c=0; c<ARROW_TICK_COLUMNS; c++)
        {
         uchar colBuf[];
         ArrayResize(colBuf,m_columnBlockBytes);
         ArrayInitialize(colBuf,0);

         //--- validity bitmap: all ticks are valid, so every bit is 1
         //--- across the first ceil(n/8) bytes.
         for(int i=0; i<n; i++)
           {
            int byteIdx=i/8, bitIdx=i%8;
            colBuf[byteIdx] = (uchar)(colBuf[byteIdx] | (1<<bitIdx));
           }

         int dataOff = m_validityBytes;
         for(int i=0; i<n; i++)
           {
            long   lv=0;
            double dv=0.0;
            switch(c)
              {
               case 0: lv=ticks[i].time_msc;                       break;
               case 1: dv=ticks[i].bid;                            break;
               case 2: dv=ticks[i].ask;                            break;
               case 3: dv=ticks[i].last;                           break;
               case 4: dv=ticks[i].volume_real;                    break;
               case 5: lv=(long)ticks[i].flags;                    break;
              }
            if(ArrowColumnIsInt64[c]==1)
               PackValue(colBuf,dataOff+i*ARROW_ELEM_SIZE,lv);
            else
               PackValue(colBuf,dataOff+i*ARROW_ELEM_SIZE,dv);
           }

         RtlMoveMemory(m_pBase+offset+colBase,colBuf,m_columnBlockBytes);
         colBase += m_columnBlockBytes;
        }

      //--- 3) flip generation to even (stable) - this is the publish point.
      //---    Only now does the batch become visible/consistent to readers.
      hdr.generation=writeGen+1;         // even -> stable
      ArrayInitialize(hb,0);
      PackHeader(hb,0,hdr);
      RtlMoveMemory(m_pBase+offset,hb,ARROW_HEADER_SIZE);

      m_generation = hdr.generation;
      m_activeSlot = targetSlot;
      return(true);
     }

   int  SlotSize(void)        const { return(m_slotSize); }
   int  Capacity(void)        const { return(m_capacity); }
   long BatchSeq(void)        const { return(m_batchSeq); }

   void Deinit(void)
     {
      if(m_pBase!=0)  { UnmapViewOfFile(m_pBase); m_pBase=0; }
      if(m_hMapping!=0){ CloseHandle(m_hMapping);  m_hMapping=0; }
     }
  };
//+------------------------------------------------------------------+
