import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.stream.Collectors;

/// <summary>
/// Represents an item in the warehouse inventory stock.
/// </summary>
class StockItem
{
    private String _name;
    private double _price;
    private int _quantity;
    private String _rarity; // Common, Rare, Legendary

    /// <summary>
    /// Initializes a new instance of the StockItem class.
    /// </summary>
    public StockItem(String name, double price, int quantity, String rarity)
    {
        _name = name;
        _price = price;
        _quantity = quantity;
        _rarity = rarity;
    }

    /// <summary>
    /// Gets the name of the item.
    /// </summary>
    public String GetName() { return _name; }

    /// <summary>
    /// Gets the price of the item.
    /// </summary>
    public double GetPrice() { return _price; }

    /// <summary>
    /// Gets the stock quantity available.
    /// </summary>
    public int GetQuantity() { return _quantity; }

    /// <summary>
    /// Gets the rarity class of the item.
    /// </summary>
    public String GetRarity() { return _rarity; }

    /// <summary>
    /// Calculates the total monetary value of this stock item (price * quantity).
    /// </summary>
    public double GetTotalValue() { return _price * _quantity; }
}

/// <summary>
/// Represents a possible drop from a weighted loot table.
/// </summary>
class LootDrop
{
    private String _itemName;
    private int _weight;

    /// <summary>
    /// Initializes a new instance of the LootDrop class.
    /// </summary>
    public LootDrop(String itemName, int weight)
    {
        _itemName = itemName;
        _weight = weight;
    }

    /// <summary>
    /// Gets the name of the item.
    /// </summary>
    public String GetItemName() { return _itemName; }

    /// <summary>
    /// Gets the odds weight.
    /// </summary>
    public int GetWeight() { return _weight; }
}

/// <summary>
/// Algorithmic practice focused on data structures, stock filtering, grouping, and weighted distributions.
/// </summary>
public class DataExercise
{
    private static final Random _random = new Random();
    private static final ArrayList<StockItem> _inventory = new ArrayList<>();
    private static final ArrayList<LootDrop> _lootTable = new ArrayList<>();

    /// <summary>
    /// Entry point of the data structures exercise.
    /// </summary>
    public static void main(String[] args)
    {
        // Populate inventory stock items
        _inventory.add(new StockItem("Potion de Soin II", 15.0, 12, "Common"));
        _inventory.add(new StockItem("Potion de Force IV", 45.0, 3, "Rare"));
        _inventory.add(new StockItem("Elixir du Phenix", 250.0, 1, "Legendary"));
        _inventory.add(new StockItem("Potion de Mana I", 10.0, 25, "Common"));
        _inventory.add(new StockItem("Antidote standard", 8.0, 2, "Common"));
        _inventory.add(new StockItem("Potion d'Invisibilite", 120.0, 4, "Rare"));

        // Populate weighted loot table
        _lootTable.add(new LootDrop("Fiole Vide", 70));
        _lootTable.add(new LootDrop("Ingredient Rare", 25));
        _lootTable.add(new LootDrop("Grimoire Ancien", 5));

        ConsoleUI.Clear();
        ConsoleUI.DrawHeader("Stock and Data Algorithms", ConsoleUI.GREEN);

        // TODO 1: Filter items low in stock (quantity < 5)
        System.out.println("\n--- 1: ALERTES DE RUPTURE DE STOCK (Quantite < 5) ---");
        List<StockItem> lowStockItems = GetLowStockItems(_inventory, 5);
        for (StockItem item : lowStockItems)
        {
            System.out.printf("- ALERTE: %s | Quantite restante: %d (Prix unit: %.2f GP)%n",
                item.GetName(), item.GetQuantity(), item.GetPrice());
        }

        // TODO 2: Sort inventory by total stock value descending
        System.out.println("\n--- 2: VALEUR DU STOCK (TRI DECROISSANT PAR VALEUR TOTALE) ---");
        List<StockItem> sortedItems = SortInventoryByTotalValue(_inventory);
        for (StockItem item : sortedItems)
        {
            System.out.printf("- %s | Total: %.2f GP (Qte: %d x %.2f GP)%n",
                item.GetName(), item.GetTotalValue(), item.GetQuantity(), item.GetPrice());
        }

        // TODO 3: Count items by rarity category using a Map
        System.out.println("\n--- 3: GROUPEMENT PAR DIVISION DE RARETE ---");
        HashMap<String, Integer> rarityDistribution = GetRarityCountMap(_inventory);
        for (Map.Entry<String, Integer> entry : rarityDistribution.entrySet())
        {
            System.out.printf("- Rarete: %s | Nombre de references: %d%n", entry.getKey(), entry.getValue());
        }

        // TODO 4: Select items using Weighted Random Selection
        System.out.println("\n--- 4: SIMULATION DE WEIGHTED RANDOM LOOT (5 Tirages) ---");
        for (int i = 1; i <= 5; i++)
        {
            LootDrop rolled = RollLoot(_lootTable);
            System.out.printf("Tirage %d: %s%n", i, rolled.GetItemName());
        }

        InputHelper.PressEnterToContinue();
    }

    /// <summary>
    /// Filters the inventory list to extract items with a quantity strictly lower than the threshold.
    /// </summary>
    private static List<StockItem> GetLowStockItems(List<StockItem> inventory, int threshold)
    {
        // ==========================================
        // TODO 1: ALERTES DE RUPTURE DE STOCK
        // CONTEXTE : Le joueur a besoin de savoir quels consommables ou munitions vont s'épuiser.
        // CONSIGNE : Parcourez l'inventaire fourni et retournez uniquement les objets dont la quantité restante
        //            est strictement inférieure au 'threshold' spécifié.
        // ENTRÉE : List<StockItem> (l'inventaire global) et int threshold (le seuil d'alerte, ex: 5).
        // RETOUR : List<StockItem> filtrée contenant uniquement les objets en alerte.
        // TECHNIQUE : Utilisez .stream().filter() ou une simple boucle for-each.
        // ==========================================
        return inventory.stream()
            .filter(item -> item.GetQuantity() < threshold)
            .collect(Collectors.toList());
    }

    /// <summary>
    /// Sorts the inventory in descending order based on the total stock value.
    /// </summary>
    private static List<StockItem> SortInventoryByTotalValue(List<StockItem> inventory)
    {
        // ==========================================
        // TODO 2: TRI DE L'INVENTAIRE PAR VALEUR
        // CONTEXTE : Utile pour afficher en premier les objets les plus précieux ou coûteux dans les menus marchands.
        // CONSIGNE : Triez la liste des objets en ordre décroissant de leur valeur totale accumulée en stock
        //            (valeur totale = quantité * prix unitaire, accessible via GetTotalValue()).
        // ENTRÉE : List<StockItem> inventory (les objets actuels).
        // RETOUR : List<StockItem> ordonnée par valeur décroissante.
        // TECHNIQUE : Utilisez .stream().sorted() avec un Comparator personnalisé Double.compare(val2, val1).
        // ==========================================
        return inventory.stream()
            .sorted((item1, item2) -> Double.compare(item2.GetTotalValue(), item1.GetTotalValue()))
            .collect(Collectors.toList());
    }

    /// <summary>
    /// Groups the items in the inventory and counts references per rarity level.
    /// </summary>
    private static HashMap<String, Integer> GetRarityCountMap(List<StockItem> inventory)
    {
        // ==========================================
        // TODO 3: GROUPEMENT ET DÉCOMPTE PAR RARETÉ
        // CONTEXTE : Statistiques de jeu pour analyser la répartition du butin récolté par le joueur.
        // CONSIGNE : Remplissez une table de hachage (HashMap) dont la clé est le nom de la rareté (Common, Rare, etc.)
        //            et la valeur est le nombre d'objets distincts (le nombre de références) appartenant à cette catégorie.
        // ENTRÉE : List<StockItem> inventory.
        // RETOUR : Un HashMap<String, Integer> contenant les totaux par rareté.
        // TECHNIQUE : Bouclez sur l'inventaire, lisez le String GetRarity(), et incrémentez le compteur dans la Map
        //             avec map.put(rarity, map.getOrDefault(rarity, 0) + 1).
        // ==========================================
        HashMap<String, Integer> countMap = new HashMap<>();
        for (StockItem item : inventory)
        {
            String rarity = item.GetRarity();
            countMap.put(rarity, countMap.getOrDefault(rarity, 0) + 1);
        }
        return countMap;
    }

    /// <summary>
    /// Selects a drop from the loot table according to the weight values.
    /// </summary>
    private static LootDrop RollLoot(List<LootDrop> lootTable)
    {
        // ==========================================
        // TODO 4: SÉLECTION ALÉATOIRE PONDÉRÉE (LOOT DROP)
        // CONTEXTE : Permet de générer des récompenses aléatoires mais équilibrées (ex: 70% objets communs, 5% légendaires).
        // CONSIGNE : 
        //   1. Additionnez tous les poids des objets de la lootTable pour obtenir la somme totale.
        //   2. Tirez un nombre aléatoire entre 0 (inclus) et cette somme totale (exclus).
        //   3. Parcourez la table : soustrayez le poids de chaque objet de la valeur tirée.
        //   4. Dès que la valeur devient strictement inférieure au poids de l'objet actuel, retournez cet objet.
        // ENTRÉE : List<LootDrop> lootTable (liste des récompenses possibles avec leur poids).
        // RETOUR : Le LootDrop sélectionné aléatoirement.
        // ==========================================
        int totalWeight = 0;
        for (LootDrop drop : lootTable)
        {
            totalWeight += drop.GetWeight();
        }

        int randVal = _random.nextInt(totalWeight);
        for (LootDrop drop : lootTable)
        {
            if (randVal < drop.GetWeight())
            {
                return drop;
            }
            randVal -= drop.GetWeight();
        }
        return lootTable.get(0);
    }
}
