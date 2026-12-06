"""SQLite repository for the strategy definitions used by Python calculations and the web API."""
import sqlite3
from typing import Any

from Application.ports import IStrategyRepository
from Infrastructure import sqlite_gateway


class SQLiteStrategyRepository(IStrategyRepository):
    def open_positions(self, strategy_id, symbol, tf_enum, until):
        """(buys, sells) open after the saved StrategyCollection rows of the pair up to until: an entry opens, an exit closes its side (as Walk)."""
        buy, sell = sqlite_gateway.signal_direction("BUY"), sqlite_gateway.signal_direction("SELL")
        buys = sells = 0
        with sqlite_gateway.read_connection() as connection:
            rows = connection.execute(
                "SELECT role, signal_direction FROM StrategyCollection WHERE strategy_id = ? AND name = ? AND tf_enum = ? AND bar_time <= ? "
                "ORDER BY bar_time, role", (strategy_id, symbol, tf_enum, until)).fetchall()
        for role, direction in rows:
            if role == "entry":
                buys += direction == buy
                sells += direction == sell
            elif role == "exit":
                buys = 0 if direction == buy else buys
                sells = 0 if direction == sell else sells
        return buys, sells

    def list_strategies(self) -> list[dict[str, Any]]:
        signals = sqlite_gateway.setting_int("collection_signals")
        sides = {
            sqlite_gateway.signal_direction("BUY"): "BUY",
            sqlite_gateway.signal_direction("SELL"): "SELL",
        }
        with sqlite_gateway.read_connection() as connection:
            connection.row_factory = sqlite3.Row
            strategies = [dict(row) for row in connection.execute(
                "SELECT strategy_id, name, reference, strategy_enabled, strategy_available, bar0 "
                "FROM Setting_Strategy ORDER BY strategy_id"
            )]
            for strategy in strategies:
                strategy["slots"] = [dict(row) for row in connection.execute(
                    "SELECT s.slot, s.collection, s.source_id, s.tf_enum, i.type_name, "
                    "COALESCE(s.params, i.params) AS params, i.level_high, i.level_low "
                    "FROM Setting_StrategyIndicator s "
                    "LEFT JOIN indicators i ON s.collection = ? AND i.type_enum = s.source_id "
                    "WHERE s.strategy_id = ?",
                    (signals, strategy["strategy_id"]),
                )]
                strategy["conditions"] = [
                    dict(row, signal_direction=sides.get(row["signal_direction"], "NONE"))
                    for row in connection.execute(
                        "SELECT role, signal_direction, slot, rule "
                        "FROM Setting_StrategyCondition WHERE strategy_id = ?",
                        (strategy["strategy_id"],),
                    )
                ]
        return strategies
