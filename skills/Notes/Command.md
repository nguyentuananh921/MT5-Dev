# Command Note

Note lại các command để chạy cho nhanh.

## EA Module
 - **Lệnh compile:**
  ```powershell
  # /log must be a scratchpad path; a bare /log drops the log next to the source.
  Start-Process "C:\Program Files\MetaTrader 5\MetaEditor64.exe" -Wait -ArgumentList '/compile:"<file.mq5>"','/log:"<scratchpad>\compile.log"'
  Get-Content "<scratchpad>\compile.log" -Encoding Unicode
  ```

## EA Web

## Library

 ### [Pull All]

  ```powershell
  $vendors = @(
      "D:\MT5-Dev\Library\Kronos",
      "D:\MT5-Dev\Library\tradecanvas",
      "D:\MT5-Dev\Library\xgboost"
  )

  foreach ($repo in $vendors) {
      Write-Host "Pulling $repo"
      git -C $repo pull
      if ($LASTEXITCODE -ne 0) { break }
  }
  ```
 ### [Git Ignore]
  ```powershell
  Add-Content -Path 'D:\MT5-Dev\.gitignore' -Value '/Library/xgboost/'
  ```
 ### [Git CheckIgnore]
  ```powershell
  git -C 'D:\MT5-Dev' status --short --ignored=matching
  git -C 'D:\MT5-Dev' ls-files --others --ignored --exclude-standard |
    git -C 'D:\MT5-Dev' check-ignore -v --stdin
  ```
## Python Library
 - **Start Python không cần EA** (EA đã chạy ít nhất một lần để có Setting; EA gắn sau thì nối vào, EA đóng thì Python dừng): `--train-xgboost` thì train XGBoost một lần khi dữ liệu đã có trong DB.
  ```powershell
  + 'D:\MT5-Dev\Library\Python'
  + python main.py --database "EA V5 SQLLite\Database\EA V5 SQLLite_Common.sqlite3" --train-xgboost
  ```
  + Trạng thái mỗi tay (start lúc nào, tính tới đâu): row `worker_<tay>` của `Setting_PythonBridge` (DB Common).
  + Lỗi (cả khi EA start Python): `<MT5_TERMINAL_DATA>\MQL5\Files\EA V5 SQLLite\Debug\Python_Error.txt` (`sqlite_gateway.debug_path`) của mọi tay; `Python_Timing.txt` cạnh nó là số đo tạm; lần chạy trước là `*.prev.txt`.
 - **Manual Train XGBoost**
  ```powershell
  + 'D:\MT5-Dev\Library\Python'
  + python -m AIIntegrate.xgboost_train --database "EA V5 SQLLite\Database\EA V5 SQLLite_Common.sqlite3"
  ```
## Database
 - **Thu nhỏ DB sau khi xoá table / row** (SQLite không trả dung lượng khi `DROP` / `DELETE`; index tự cập nhật, không cần reindex). Dừng EA và Python trước:
  ```powershell
  # mọi file .sqlite3 (DB Common và DB của các account) của terminal đang dùng (<MT5_EA_DATABASE>)
  $db = "$env:APPDATA\MetaQuotes\Terminal\D0E8209F77C8CF37AD8BF550E51FF075\MQL5\Files\EA V5 SQLLite\Database"
  Get-ChildItem $db -Recurse -Filter *.sqlite3 | % { python -c "import sqlite3,sys,os; db=sqlite3.connect(sys.argv[1]); ok=db.execute('PRAGMA quick_check').fetchone()[0]; db.execute('VACUUM'); db.execute('PRAGMA wal_checkpoint(TRUNCATE)'); db.close(); print(os.path.basename(sys.argv[1]), ok, round(os.path.getsize(sys.argv[1])/1048576, 2), 'MB')" $_.FullName }

  # rồi start Python không cần EA (Python Library ở trên; thêm --train-xgboost để train XGBoost)
  Set-Location 'D:\MT5-Dev\Library\Python'
  python main.py --database "EA V5 SQLLite\Database\EA V5 SQLLite_Common.sqlite3"
  ```
  + Xoá cả file DB thì không cần (EA tạo lại). 2026-11-30: DB account chỉ còn `TradingOrderDetail`: 4.6 GB → 0.65 MB.


## Skills
 ### [Addon Skills]
  Vendor skill ở `skills\Addon\.claude\skills\` (gitignore), cài bằng skills CLI theo `skills\Addon\skills-lock.json`; plugin `mt5-tools` load qua [marketplace.json](../../.claude-plugin/marketplace.json).
  ```powershell
  Set-Location 'D:\MT5-Dev\skills\Addon'
  npx skills@latest experimental_install   # restore từ skills-lock.json (máy mới / sau khi clone)
  npx skills@latest update -p              # cập nhật bản mới, ghi lại skills-lock.json
  npx skills@latest list

  # Addon bị gitignore nên marketplace phải là source local, không phải GitHub
  claude plugin marketplace remove mt5-marketplace
  claude plugin marketplace add D:\MT5-Dev
  claude plugin install mt5-tools@mt5-marketplace
  claude plugin marketplace update mt5-marketplace   # sau mỗi lần update skill, rồi mở session mới
  ```
 ### [Khác]
 ```powershell
  claude plugin marketplace add nguyentuananh921/MT5-Dev
  claude plugin install mt5-tools@mt5-marketplace

  git add skills/
  git commit -m "Update skills files"
  git push
  claude plugin marketplace update mt5-marketplace
  claude plugin list
  claude --version
  node -v
  //MCP server
   claude mcp add <ten-server> -- <lenh-chay> <tham-so-1> <tham-so-2>
   claude mcp add my-mcp -- npx -y @modelcontextprotocol/server-filesystem D:\MT5-Dev
  // Check mcp server
   claude mcp list
  //Create mcp server
   pip install mcp
   claude mcp add -s user mt5-tools -- python D:\MT5-Dev\scripts\mt5_mcp_server.py
  //Project settings (hook Stop -> mt5-tools check_rule_gate): file thật ở skills\Config\.claude, các .claude của project là junction tới đó
   New-Item -ItemType Junction -Path "D:\MT5-Dev\.claude" -Target "D:\MT5-Dev\skills\Config\.claude"
   New-Item -ItemType Junction -Path "D:\MT5-Dev\Experts\Anhnt\Example EA\4. Combination EA V5\.claude" -Target "D:\MT5-Dev\skills\Config\.claude"
  //Skill
   npx skills@latest add emilkowalski/skills --skill emil-design-eng -a claude-code -g
   npx skills@latest add pbakaus/impeccable --skill impeccable -a claude-code -g
  //Xóa bản cũ
   npx skills remove --global emil-design-eng
  //
   Set-Location 'D:\MT5-Dev\skills\Addon'
   cd /d D:\MT5-Dev\skills\Addon
   npx skills@latest add emilkowalski/skills --skill emil-design-eng -a claude-code
   npx skills@latest add pbakaus/impeccable --skill impeccable -a claude-code
   claude --add-dir 'D:\MT5-Dev\skills\Addon'
 ```powershell

/plugin marketplace add nguyentuananh921/MT5-Dev
/plugin install nguyentuananh921@tradecanvasMT5-Dev

/emil-design-eng Review the animation and interaction on this page.
/impeccable Critique and polish this page for production.