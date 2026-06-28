import random
from collections import Counter
from typing import List, Dict

from i_console_ui import ConsoleUI
from i_input_helper import InputHelper

class StockItem:
    """Represents an item in the warehouse inventory stock."""
    
    # COMMENTAIRE PÉDAGOGIQUE: Utilisation des propriétés (properties) au lieu des getters de Java.
    # On garantit l'encapsulation (attributs "privés" avec _) tout en offrant une interface épurée.
    def __init__(self, name: str, price: float, quantity: int, rarity: str):
        self._name = name
        self._price = price
        self._quantity = quantity
        self._rarity = rarity
        
    @property
    def name(self) -> str:
        return self._name
        
    @property
    def price(self) -> float:
        return self._price
        
    @property
    def quantity(self) -> int:
        return self._quantity
        
    @property
    def rarity(self) -> str:
        return self._rarity
        
    @property
    def total_value(self) -> float:
        return self._price * self._quantity

    # COMMENTAIRE PÉDAGOGIQUE: Les méthodes magiques (__str__, __repr__, __eq__, __hash__)
    # permettent aux objets de s'intégrer de manière transparente avec le reste du langage.
    def __str__(self) -> str:
        return f"{self.name} (Qte: {self.quantity}, Prix: {self.price:.2f} GP, Rareté: {self.rarity})"

    def __repr__(self) -> str:
        return f"StockItem(name={self.name!r}, price={self.price!r}, quantity={self.quantity!r}, rarity={self.rarity!r})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, StockItem):
            return NotImplemented
        return self.name == other.name

    def __hash__(self) -> int:
        return hash(self.name)


class LootDrop:
    """Represents a possible drop from a weighted loot table."""
    
    def __init__(self, item_name: str, weight: int):
        self._item_name = item_name
        self._weight = weight
        
    @property
    def item_name(self) -> str:
        return self._item_name
        
    @property
    def weight(self) -> int:
        return self._weight

    def __str__(self) -> str:
        return f"{self.item_name} (Weight: {self.weight})"

    def __repr__(self) -> str:
        return f"LootDrop(item_name={self.item_name!r}, weight={self.weight!r})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, LootDrop):
            return NotImplemented
        return self.item_name == other.item_name

    def __hash__(self) -> int:
        return hash(self.item_name)


class DataExercise:
    """Algorithmic practice focused on data structures, stock filtering, grouping, and weighted distributions."""
    
    def __init__(self):
        self.inventory: List[StockItem] = []
        self.loot_table: List[LootDrop] = []

    def get_low_stock_items(self, threshold: int) -> List[StockItem]:
        # COMMENTAIRE PÉDAGOGIQUE: La compréhension de liste remplace avantageusement une boucle for
        # avec condition if, réduisant 4 lignes de code Java à une seule ligne lisible.
        return [item for item in self.inventory if item.quantity < threshold]

    def sort_inventory_by_total_value(self) -> List[StockItem]:
        # COMMENTAIRE PÉDAGOGIQUE: sorted() avec une lambda fonction est la méthode fonctionnelle
        # et idiomatique pour trier des objets sur mesure, remplaçant l'interface Comparable de Java.
        return sorted(self.inventory, key=lambda item: item.total_value, reverse=True)

    def get_rarity_count_map(self) -> Dict[str, int]:
        # COMMENTAIRE PÉDAGOGIQUE: collections.Counter est spécifiquement conçu pour ce cas d'usage.
        # Il remplace la logique laborieuse d'insertion/incrémentation des clés dans un dictionnaire.
        return dict(Counter(item.rarity for item in self.inventory))

    def roll_loot(self) -> LootDrop:
        if not self.loot_table:
            return None
        total_weight = sum(drop.weight for drop in self.loot_table)
        if total_weight <= 0:
            return self.loot_table[0]
        rand_val = random.randint(0, total_weight - 1)
        
        for drop in self.loot_table:
            if rand_val < drop.weight:
                return drop
            rand_val -= drop.weight
            
        return self.loot_table[0] if self.loot_table else None

    def main(self):
        self.inventory.extend([
            StockItem("Potion de Soin II", 15.0, 12, "Common"),
            StockItem("Potion de Force IV", 45.0, 3, "Rare"),
            StockItem("Elixir du Phenix", 250.0, 1, "Legendary"),
            StockItem("Potion de Mana I", 10.0, 25, "Common"),
            StockItem("Antidote standard", 8.0, 2, "Common"),
            StockItem("Potion d'Invisibilite", 120.0, 4, "Rare")
        ])

        self.loot_table.extend([
            LootDrop("Fiole Vide", 70),
            LootDrop("Ingredient Rare", 25),
            LootDrop("Grimoire Ancien", 5)
        ])

        ConsoleUI.clear()
        ConsoleUI.draw_header("Stock and Data Algorithms", ConsoleUI.GREEN)

        print("\n--- 1: ALERTES DE RUPTURE DE STOCK (Quantité < 5) ---")
        for item in self.get_low_stock_items(5):
            print(f"- ALERTE: {item.name} | Quantité restante: {item.quantity} (Prix unit: {item.price:.2f} GP)")

        print("\n--- 2: VALEUR DU STOCK (TRI DÉCROISSANT PAR VALEUR TOTALE) ---")
        for item in self.sort_inventory_by_total_value():
            print(f"- {item.name} | Total: {item.total_value:.2f} GP (Qte: {item.quantity} x {item.price:.2f} GP)")

        print("\n--- 3: GROUPEMENT PAR DIVISION DE RARETÉ ---")
        for rarity, count in self.get_rarity_count_map().items():
            print(f"- Rareté: {rarity} | Nombre de références: {count}")

        print("\n--- 4: SIMULATION DE WEIGHTED RANDOM LOOT (5 Tirages) ---")
        for i in range(1, 6):
            rolled = self.roll_loot()
            print(f"Tirage {i}: {rolled.item_name}")

        InputHelper.press_enter_to_continue()

if __name__ == "__main__":
    app = DataExercise()
    app.main()
