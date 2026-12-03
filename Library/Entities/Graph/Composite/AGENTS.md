# Graph Composite
 Child của [skills\AGENTS.md](../../../../skills/AGENTS.md); luật chung ở [CodingRule Avoid Bug](../../../../skills/rules/2.%20CodingRule.md#avoid-bug).
 ## Avoid Bug
  - **Phần kéo được trên chart phải nằm trong chart:** giá ở xa (SL của basket) làm hộp Stop ra ngoài màn hình, không nắm được. Mẫu `CTradeSetupBox::Layout`: hộp giữ trong mép chart, vùng màu vẫn tới giá.
  - **Stop không vượt Entry:** muốn dời Stop xa hơn thì kéo cả box trước. Chỗ nắm phải đủ lớn: `CTradeSetupBox::PartAt` cho kéo cả strip trống (sau P&L, trước icon X), không chỉ icon grip (2026-11-27).
