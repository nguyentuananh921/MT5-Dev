Before responding to requests or making changes in this repository, read and follow [the project rules](../skills/AGENTS.md) (`@../skills/AGENTS.md`). They define the project workflow, working areas, and rules for changes.

# Working Areas

The repository is organized by the modular, event-driven system in `skills/AGENTS.md`. Read the `AGENTS.md` inside the directory being changed before editing:

- EA module: `Experts/Anhnt/Example EA/4. Combination EA V5/`
- EA web client: `Experts/Anhnt/Example EA/4. Combination EA V5/Web/`
- Python calculation and communication service: `Library/Python/`
- Shared MQL5 base classes and collections: `Library/`
- Runtime SQLite: `<terminal-data>/MQL5/Files/EA V5 SQLLite/Database`
- Documentation and implementation notes: `skills/`

`skills/AGENTS.md`, `skills/rules/2. CodingRule.md`, and the relevant child `AGENTS.md` are authoritative. The README files under generated areas may be produced by `scripts/gen-ai-docs.mjs`; do not edit them by hand.

# Build and Validation

Run validation for the affected working area.

## MQL5 EA and scripts

Compile one `.mq5` entry point with MetaEditor64. Use a scratchpad path for `/log`; the log must not be a bare relative filename.

```powershell
Start-Process "C:\Program Files\MetaTrader 5\MetaEditor64.exe" -Wait -ArgumentList '/compile:"D:\MT5-Dev\Experts\Anhnt\Example EA\4. Combination EA V5\EA V5 SQLLite.mq5"','/log:"C:\Temp\ea-v5-compile.log"'
Get-Content "C:\Temp\ea-v5-compile.log" -Encoding Unicode
```

For a single test script, replace the source path with the exact file under `Experts/Anhnt/Example EA/4. Combination EA V5/Test/`, compile it, then run it once in MetaTrader. There is no repository-wide MQL5 test runner:

```powershell
Start-Process "C:\Program Files\MetaTrader 5\MetaEditor64.exe" -Wait -ArgumentList '/compile:"D:\MT5-Dev\Experts\Anhnt\Example EA\4. Combination EA V5\Test\Indicator Parity OnIndicator.mq5"','/log:"C:\Temp\indicator-parity.log"'
```

The key parity test entries are `Indicator Parity OnIndicator.mq5`, `Strategy Parity Engine.mq5`, `TestNewCommunicationChanel.mq5`, and `Test_ChartSetSymbolPeriod.mq5`. Check the terminal Experts, Journal, and runtime database/log folders for behavior that the compiler cannot validate.

Close the target file in MetaEditor before replacing or editing it; MetaEditor buffers can overwrite unsaved external changes.

## Python

There is no pytest configuration or manifest in the active Python area. Use `py_compile` for syntax validation of changed Python modules:

```powershell
python -m py_compile "D:\MT5-Dev\Library\Python\main.py" "D:\MT5-Dev\Library\Python\server.py"
```

Communication and parity behavior can also be exercised with `TestNewCommunicationChanel.py` and the matching MQL5 test, but these require a running terminal and server.

## EA web client

From `Experts/Anhnt/Example EA/4. Combination EA V5/Web/`:

```powershell
npm install
npm run dev
npm run build
```

There is currently no web test or lint script.

## Generated documentation

The documentation generator is at `scripts/gen-ai-docs.mjs`:

```powershell
node "D:\MT5-Dev\scripts\gen-ai-docs.mjs"
node "D:\MT5-Dev\scripts\gen-ai-docs.mjs" --check
```

Run the generator after changes to generated README or AI instruction summaries.

# Architecture

## EA module

`EA V5 SQLLite.mq5` is the EA controller and parent object. Its lifecycle initializes the SQLite service and owned collections/managers in dependency order, wires all collection pointers, starts the Python bridge, creates the GUI, and sets the millisecond timer.

Use the EA as the event dispatch parent:

- Callbacks `OnInit`, `OnTick`, `OnTimer`, `OnTrade`, `OnTradeTransaction`, and `OnChartEvent` fire or dispatch clock/chart events.
- `DispatchBusEvents` drains child Bus Channel events.
- `DispatchEvent` routes terminal/chart events to the objects that own the relevant data.
- Objects fire domain events themselves instead of the EA calling `Refresh` or `OnTimer` on them.
- Strategy tester exception: `OnTick` has the direct `MQL_TESTER` branch because there is no `OnChartEvent`.

Collections and managers own data. The database is the source for settings and persisted account data; RAM collections hold calculated bars, indicators, signals, strategies, market state, history, and GUI state. Keep database, RAM, and Python representations synchronized.

## Shared MQL5 library

Shared code is outside the EA and must follow Clean Architecture: base/library code does not depend on EA or manager implementations. The main inheritance areas are:

- `Library/Entities/Bases/`: `CBaseObj` and event/data base behavior
- `Library/Entities/GBases/`: `CGBaseObj`, graphical parent/child behavior
- `Library/Entities/Controls/`: GUI controls
- `Library/Entities/Defines/`: shared enums and events
- `Library/Collections/`: live collections and setting managers
- `Library/Trading/`: trading execution
- `Library/Services/DELib/`: database and Python communication

Before modifying a shared area, read its child `AGENTS.md`. Common inheritance and event contracts are also described in `skills/rules/2. CodingRule.md`.

## Python and web

Python is an independent calculation process. It owns worker processes, strategy/indicator calculations, Kronos forecasting, and communication with the terminal and database. It communicates with the EA only through the TCP socket, file channel, SQLite database, and MT5 package.

The web client is a separate Vite/TypeScript view. It communicates with `Library/Python/server.py` through HTTP and `/socket`; preserve the same line contracts and watched symbol/timeframe data in `CPythonBridge`, `server.py`, and `Web/src/main.ts`.

# Repository Conventions

## Event and data rules

- Dispatch data changes through the Bus Channel or owned-object events; do not add polling/refresh calls from the EA when the owner object should listen to a clock or chart event.
- Batching UI or collection updates at the end of `DispatchBusEvents` is preferred over repeated rebuilds.
- In `OnChartEvent`, filter relevant event IDs and symbol/parent identity before querying chart state.
- `CBaseObj::EventSend` is the Bus Channel path for GUI clicks. Do not move it back to `EventChartCustom`.
- `CArrayObj`/`CListObj` collections should represent lists of objects, not parallel key/value arrays or ad hoc maps.
- Database writes in the EA and Python must respect the existing file write-turn and database-write queue contracts.

## MQL5 code structure

- Keep each class in one `.mqh` file with an include guard.
- Separate declaration and implementation guards according to existing large-module patterns such as `GUIPannel/`; split large modules into `<Class>_Define.mqh`, `<Class>.mqh`, and lifecycle/window files.
- Getter/setter inline code is for short accessors; keep implementation in the existing module structure.
- Check `ENUM_OBJECT_DE_TYPE`, `EventDefines.mqh`, and existing settings before declaring new objects/enums/events.
- Data properties should use enums/properties, not string-keyed lookup arrays.
- Override only lifecycle-specific behavior. Do not override `CBaseObjExt::Refresh`; use names such as `RefreshSeries`, `RefreshAccount`, or `RefreshMarket`.

## MQL5 syntax and chart safety

- Keep semicolon-containing strings out of direct method arguments. Build them in a local `string` first.
- Do not add chart-query or bulk canvas/object work to high-frequency callbacks. Chart callbacks can block while waiting for terminal queue processing.
- GUI bodies and complex controls should be created on demand when their section/window is opened. Hidden controls should not be rebuilt or redrawn every account/tick event.
- Preserve open windows and marker/layer z-order; when a chart layer changes objects, notify the panel and restore window top position.

## Comments and documentation

- Write new agent comments in English.
- Add or update the existing `//+---+` file and method headers. The file header should describe role, database/table ownership, and fired/listened events.
- Do not add source/port descriptions outside the established code header and relevant child `AGENTS.md` pattern.
- Preserve explicit `// Update in V4...` and `//` notes from Anhnt; agent changes must not remove or rewrite them.
- Use `[]` for unfinished items and `[v]` for completed items in `AGENTS.md`.

## Debugging

- Put focused `Print("MY DEBUG CClass::Method: ...")` messages in the suspected method, not as a vague file-wide log.
- Debug files belong under `MQL5\Files\<program>\Debug` or the configured `EA_DEBUG_FOLDER`; do not open/write debug files from every tick event.
- Inspect the Experts log (`MQL5\Logs\YYYYMMDD.log`) and Journal log (`Logs\YYYYMMDD.log`) before adding more instrumentation.

## Repository boundaries

- Do not edit vendor-library trees under `Library/Kronos`, `Library/tradecanvas`, or `Library/xgboost`; update vendors with `git pull`.
- Reference-only directories and unrelated EA implementations must not be modified.
- Do not create commits or push unless the user explicitly requests it.
