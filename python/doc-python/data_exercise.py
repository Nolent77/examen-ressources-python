import random
from console_ui import ConsoleUI
from input_helper import InputHelper

class StockItem:
    """Represents an item in the warehouse inventory stock."""
    
    def __init__(self, name: str, price: float, quantity: int, rarity: str):
        self._name = name
        self._price = price
        self._quantity = quantity
        self._rarity = rarity
        
    def get_name(self) -> str:
        return self._name
        
    def get_price(self) -> float:
        return self._price
        
    def get_quantity(self) -> int:
        return self._quantity
        
    def get_rarity(self) -> str:
        return self._rarity
        
    def get_total_value(self) -> float:
        return self._price * self._quantity

class LootDrop:
    """Represents a possible drop from a weighted loot table."""
    
    def __init__(self, item_name: str, weight: int):
        self._item_name = item_name
        self._weight = weight
        
    def get_item_name(self) -> str:
        return self._item_name
        
    def get_weight(self) -> int:
        return self._weight


class DataExercise:
    """Algorithmic practice focused on data structures, stock filtering, grouping, and weighted distributions."""
    
    _inventory = []
    _loot_table = []

    @staticmethod
    def _get_low_stock_items(inventory: list[StockItem], threshold: int) -> list[StockItem]:
        low_stock = []
        for item in inventory:
            if item.get_quantity() < threshold:
                low_stock.append(item)
        return low_stock

    @staticmethod
    def _sort_inventory_by_total_value(inventory: list[StockItem]) -> list[StockItem]:
        sorted_list = list(inventory)
        n = len(sorted_list)
        for i in range(n):
            for j in range(0, n - i - 1):
                if sorted_list[j].get_total_value() < sorted_list[j + 1].get_total_value():
                    temp = sorted_list[j]
                    sorted_list[j] = sorted_list[j + 1]
                    sorted_list[j + 1] = temp
        return sorted_list

    @staticmethod
    def _get_rarity_count_map(inventory: list[StockItem]) -> dict[str, int]:
        count_map = {}
        for item in inventory:
            rarity = item.get_rarity()
            if rarity in count_map:
                count_map[rarity] = count_map[rarity] + 1
            else:
                count_map[rarity] = 1
        return count_map

    @staticmethod
    def _roll_loot(loot_table: list[LootDrop]) -> LootDrop:
        if not loot_table:
            return None
        total_weight = sum(drop.get_weight() for drop in loot_table)
        if total_weight <= 0:
            return loot_table[0]
        rand_val = random.randint(0, total_weight - 1)
        
        for drop in loot_table:
            if rand_val < drop.get_weight():
                return drop
            rand_val -= drop.get_weight()
            
        return loot_table[0]

    @classmethod
    def main(cls):
        cls._inventory.append(StockItem("Potion de Soin II", 15.0, 12, "Common"))
        cls._inventory.append(StockItem("Potion de Force IV", 45.0, 3, "Rare"))
        cls._inventory.append(StockItem("Elixir du Phenix", 250.0, 1, "Legendary"))
        cls._inventory.append(StockItem("Potion de Mana I", 10.0, 25, "Common"))
        cls._inventory.append(StockItem("Antidote standard", 8.0, 2, "Common"))
        cls._inventory.append(StockItem("Potion d'Invisibilite", 120.0, 4, "Rare"))

        cls._loot_table.append(LootDrop("Fiole Vide", 70))
        cls._loot_table.append(LootDrop("Ingredient Rare", 25))
        cls._loot_table.append(LootDrop("Grimoire Ancien", 5))

        ConsoleUI.clear()
        ConsoleUI.draw_header("Stock and Data Algorithms", ConsoleUI.GREEN)

        print("\n--- 1: ALERTES DE RUPTURE DE STOCK (Quantite < 5) ---")
        low_stock_items = cls._get_low_stock_items(cls._inventory, 5)
        for item in low_stock_items:
            print(f"- ALERTE: {item.get_name()} | Quantite restante: {item.get_quantity()} (Prix unit: {item.get_price():.2f} GP)")

        print("\n--- 2: VALEUR DU STOCK (TRI DECROISSANT PAR VALEUR TOTALE) ---")
        sorted_items = cls._sort_inventory_by_total_value(cls._inventory)
        for item in sorted_items:
            print(f"- {item.get_name()} | Total: {item.get_total_value():.2f} GP (Qte: {item.get_quantity()} x {item.get_price():.2f} GP)")

        print("\n--- 3: GROUPEMENT PAR DIVISION DE RARETE ---")
        rarity_distribution = cls._get_rarity_count_map(cls._inventory)
        for rarity, count in rarity_distribution.items():
            print(f"- Rarete: {rarity} | Nombre de references: {count}")

        print("\n--- 4: SIMULATION DE WEIGHTED RANDOM LOOT (5 Tirages) ---")
        for i in range(1, 6):
            rolled = cls._roll_loot(cls._loot_table)
            print(f"Tirage {i}: {rolled.get_item_name()}")

        InputHelper.press_enter_to_continue()

if __name__ == "__main__":
    DataExercise.main()
