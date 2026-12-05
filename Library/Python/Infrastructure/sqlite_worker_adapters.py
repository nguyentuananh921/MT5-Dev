"""SQLite-backed worker settings and result-source adapters."""
import sqlite3

from Application.ports import IResultSourceFactory, IWorkerSettingsRepository
from Infrastructure import sqlite_gateway


class SQLiteWorkerSettingsRepository(IWorkerSettingsRepository):
    def setting_int(self, name: str) -> int:
        return sqlite_gateway.setting_int(name)

    def timeframes(self) -> dict[str, int]:
        return sqlite_gateway.timeframes()

    def chart_pair(self) -> tuple[str, int] | None:
        try:
            return sqlite_gateway.chart_pair()
        except (KeyError, sqlite3.OperationalError):
            return None


class SQLiteResultSourceFactory(IResultSourceFactory):
    def information(self, type_infor: int):
        return sqlite_gateway.Source(
            sqlite_gateway.TABLE_RESULT,
            sqlite_gateway.setting_int("collection_series"),
            ("type_infor",),
            (type_infor,),
        )

    def indicator(self, type_enum: int, params_text: str):
        return sqlite_gateway.Source(
            sqlite_gateway.TABLE_IND_RESULT,
            sqlite_gateway.setting_int("collection_signals"),
            ("type_enum", "params"),
            (type_enum, params_text),
        )

    def strategy(self, strategy_id: int, role: str):
        return sqlite_gateway.Source(
            sqlite_gateway.TABLE_STRATEGY_RESULT,
            sqlite_gateway.setting_int("collection_strategy"),
            ("strategy_id", "role"),
            (strategy_id, role),
        )
