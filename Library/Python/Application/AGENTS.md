# Application
Child of [Python Library](../AGENTS.md). Application contracts describe what use cases need from outer adapters.

## Ports
- Define repository and service contracts here when Application use cases own the requirement.
- Infrastructure implements these contracts; Application and Domain must not import Infrastructure implementations.
- Keep each port specific to a use case or data responsibility; avoid a generic repository interface.
- `IJobChangeListener` describes the parent's need to know when EA jobs change; it does not expose the socket protocol.
- `job_factory.py` builds bar and tick calculation jobs from the calculation catalog, worker settings, result-source factory, Strategy repository, and Domain market-data port.
- Worker settings and result-source contracts are implemented by `Infrastructure/sqlite_worker_adapters.py`; result table and sync-object identifiers remain owned by the SQLite adapter.
- `kronos_forecast.py` owns the live forecast loop; it depends on calculation/settings/market-data ports and the `IKronosForecastModel` port, while the communication server composes its adapters and forecast publisher.
- `xgboost_training.py` owns the per-symbol training workflow; dataset, trainer, and model-persistence requirements are defined by `IXGBoostDatasetRepository`, `IXGBoostTrainer`, and `IXGBoostModelRepository`.

## Calculation jobs
- `jobs.py` defines the Application-level `Job` used by calculation workflows; persistence adapters may provide its source descriptor.
