# Infrastructure
Child of [Python Library](../AGENTS.md). Modules here implement external adapters; domain and strategy policies must not import this directory.

## Responsibilities
- `sqlite_gateway.py` owns SQLite connections, settings, and legacy persistence operations; it receives the terminal's `MQL5\\Files` root from `mt5_gateway.py` and does not import the MT5 package. `sqlite_strategy_repository.py` implements the Application Strategy repository port.
- `mt5_gateway.py` owns the MetaTrader5 connection and normalizes terminal rates/ticks; `mt5_market_data_repository.py` adapts calculation market data to the Domain port.
- `kronos_model.py` adapts the Kronos vendor model; `xgboost_dataset_repository.py` reads SQLite/MT5 history and builds training datasets; `xgboost_model.py` adapts XGBoost training and model-file persistence. Their Application ports are defined in `Application/ports.py`.
- `communication_server.py` owns the one-port HTTP, WebSocket, and TCP server lifecycle; `communication_hub.py` owns connected-client subscriptions, line routing, and in-memory forecasts. Run the server as `python -m Infrastructure.communication_server` from the Python directory.
- The server composes `Application.kronos_forecast` with `KronosForecastModel`, the locked `MT5MarketDataRepository`, SQLite settings/catalog, and communication-hub callbacks. Keep the forecast loop out of the transport module.
- `python_server_client.py` owns the outbound TCP client that sends worker events/results to the server. Its port and measured-result tables are configured by `main.py`; it must not import persistence code.
- `process_host.py` owns the OS and console side of the processes: keep-awake, quick edit off, `Tee`/`LinePrefix` console output, `python_running`, and `worker_command` (starts `main.py` or the communication-server module).
- `jobs_listener.py` implements `Application.ports.IJobChangeListener`; `JobsListen` owns the parent's `jobs_listen` TCP client and the EA's `jobs|...` protocol.
- `sqlite_worker_adapters.py` implements Application worker-setting reads and builds SQLite-specific result-source descriptors for calculation jobs.

## Dependency rules
- `Domain\` (including `Domain\Strategy\`) receives settings, timeframe maps, and market data through parameters and ports defined inward.
- Repository interfaces belong to the inner Application (or Domain when genuinely domain-owned); this Infrastructure layer supplies their SQLite implementation. Avoid a generic `Infrastructure_repository` module.
- Infrastructure adapters do not call each other to publish application events. `sqlite_gateway.milestone_set` persists state; the application sends the corresponding socket event.
- Preserve the SQLite schema, terminal timing semantics, and existing TCP/HTTP/WebSocket line contracts.
- `MT5MarketDataRepository` accepts an optional terminal context-manager lock; the server shares `TERMINAL` with its HTTP rates handlers because the MetaTrader5 package is not thread-safe. Do not nest that lock around repository calls.

## Avoid Bug
- Do not call `fetch_closed_bars(..., 0)` for an unbounded MT5 history request; terminal `maxbars` is 100000000 and the IPC request can fail. The XGBoost dataset adapter fetches from its earliest stored strategy row instead.

## Việc chưa làm
- [] `RETRY` của kết nối: `python_server_client` 5 s, `jobs_listener` 2 s. Chưa rõ có phải chủ ý; nếu không thì thống nhất một giá trị.
