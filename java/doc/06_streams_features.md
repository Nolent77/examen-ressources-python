# ⚡ Fonctionnalités Modernes Java (Streams, Records, Optional)

Ce module présente les outils modernes de Java pour raccourcir drastiquement votre code, éliminer le code répétitif (boilerplate), et manipuler les collections avec élégance.

---

## 1. L'API Stream & Expressions Lambdas (Équivalent de LINQ)

L'API Stream (disponible depuis Java 8) permet d'effectuer des opérations de filtrage, de tri, de recherche et de transformation sur les collections dans un style fonctionnel.

### Principes
Un Stream s'exécute en 3 phases :
1. **Création** : Obtenir un flux depuis une collection (`collection.stream()`).
2. **Opérations Intermédiaires** (lazy) : Filtrer, transformer (`filter`, `map`). Ces opérations retournent un nouveau Stream et ne sont exécutées que lorsque l'étape 3 est appelée.
3. **Opération Terminale** : Produire un résultat (`collect`, `count`, `forEach`, `findFirst`).

### Correspondance directe C# (LINQ) ➔ Java (Stream)

| Opération | C# (LINQ) | Java (Stream) |
| :--- | :--- | :--- |
| **Filtrer** | `.Where(x => x.IsActive)` | `.filter(x -> x.IsActive())` |
| **Transformer** | `.Select(x => x.Name)` | `.map(x -> x.GetName())` |
| **Premier ou par défaut** | `.FirstOrDefault()` | `.findFirst().orElse(null)` |
| **Compter** | `.Count()` | `.count()` |
| **Vérifier si un correspond** | `.Any(x => x.IsBooked)` | `.anyMatch(x -> x.IsBooked())` |
| **Vérifier si tous correspondent** | `.All(x => x.IsActive)` | `.allMatch(x -> x.IsActive())` |
| **Convertir en Liste** | `.ToList()` | `.collect(Collectors.toList())` |

### Exemples Concrets d'utilisation

**Exemple 1 : Trouver un objet dans une liste par son ID (Le "rechercheur" en 1 ligne)**
```java
// C#
Room room = _rooms.FirstOrDefault(r => r.Id == targetId);

// Java
Room room = _rooms.stream()
                  .filter(r -> r.GetId().equals(targetId))
                  .findFirst()
                  .orElse(null); // Renvoie null si aucune chambre ne correspond
```

**Exemple 2 : Filtrer une liste et extraire des attributs**
```java
import java.util.List;
import java.util.stream.Collectors;

// Récupérer la liste des noms de toutes les chambres libres
List<String> freeRoomNames = _rooms.stream()
                                    .filter(r -> !r.IsBooked())
                                    .map(Room::GetType) // Syntaxe raccourcie pour : r -> r.GetType()
                                    .collect(Collectors.toList());
```

**Exemple 3 : Vérifier des conditions globales**
```java
// Est-ce qu'au moins une chambre de type "Suite" est disponible ?
boolean hasFreeSuite = _rooms.stream()
                             .anyMatch(r -> r.GetType().contains("Suite") && !r.IsBooked());
```

---

## 2. Les Records (Tueur de Boilerplate - Java 14+)

Si vous avez besoin de créer des petites classes pour modéliser des structures de données simples et immuables (comme une sauvegarde, un score, ou une configuration d'ingrédient), écrire les champs privés, le constructeur, les getters, `equals()`, `hashCode()` et `toString()` est extrêmement verbeux.

Java propose le mot-clé **`record`** qui génère tout cela automatiquement en 1 seule ligne !

### Exemple de déclaration
```java
// Génère automatiquement : champs privés finaux, constructeur, getters (nommés id(), type(), price()), equals(), hashCode() et toString().
public record ItemConfig(String id, String name, double basePrice) {}
```

### Utilisation
```java
public class RecordDemo
{
    public static void main(String[] args)
    {
        // 1. Instanciation normale
        ItemConfig config = new ItemConfig("H01", "Herbe Bleue", 15.0);

        // 2. Les getters portent le nom des variables (pas de préfixe "get")
        System.out.println("Nom : " + config.name()); // "Herbe Bleue"
        System.out.println("Prix : " + config.basePrice()); // 15.0

        // 3. Le toString() est déjà magnifiquement formaté !
        System.out.println(config); 
        // Affiche : ItemConfig[id=H01, name=Herbe Bleue, basePrice=15.0]
    }
}
```

> [!WARNING]
> Les propriétés d'un `record` sont **finales** (immuables). Vous ne pouvez pas faire `config.basePrice = 20.0` ni modifier leurs valeurs après création. C'est parfait pour stocker des données de référence (recettes, prix de base, configurations), mais pas pour des objets d'état de jeu dynamiques.

---

## 3. L'API `Optional<T>` (Java 8+)

`Optional<T>` est un conteneur d'objet qui peut ou non contenir une valeur non nulle. Il est principalement utilisé comme type de retour de méthode pour indiquer explicitement que le résultat peut être absent, évitant ainsi le retour sauvage de `null` pouvant provoquer des `NullPointerException`.

```java
import java.util.Optional;

public class Hotel
{
    // Retourne un Optional : signale au développeur que la chambre peut ne pas exister
    public Optional<Room> FindRoom(String id)
    {
        return _rooms.stream()
                     .filter(r -> r.GetId().equals(id))
                     .findFirst(); // Renvoie un Optional<Room> (vide ou contenant la chambre)
    }
}

// Utilisation sécurisée :
Optional<Room> optionalRoom = hotel.FindRoom("99");

if (optionalRoom.isPresent()) // Vérifier la présence
{
    Room room = optionalRoom.get(); // Extraire la valeur
    System.out.println("Trouvée : " + room.GetType());
}
else
{
    System.out.println("Chambre introuvable !");
}

// Syntaxe alternative compacte :
Room room = hotel.FindRoom("99").orElseThrow(() -> new IllegalArgumentException("ID invalide !"));
```

---

## 4. Initialisation Express (Java 9+)

Finie l'époque où il fallait écrire 4 lignes pour créer une liste fixe d'ingrédients. Java propose désormais des méthodes statiques d'initialisation rapide :

```java
import java.util.List;
import java.util.Map;
import java.util.Set;

// 1. Liste immuable
List<String> tags = List.of("RPG", "Simulation", "Tycoon");

// 2. Ensemble immuable
Set<String> uniqueCodes = Set.of("ADMIN", "PLAYER", "GUEST");

// 3. Dictionnaire (Map) immuable (paires clé, valeur)
Map<String, Integer> basePrices = Map.of(
    "Herb", 10,
    "Mushroom", 15,
    "Elixir", 50
);
```

> [!IMPORTANT]
> Les collections renvoyées par `.of()` sont **strictement immuables**. Si vous essayez de faire `tags.add("Action")` ou `basePrices.put("Wood", 5)`, le programme lèvera une exception `UnsupportedOperationException`.
> Si vous voulez créer une liste dynamique pré-remplie, passez la liste immuable au constructeur :
> `ArrayList<String> activeTags = new ArrayList<>(List.of("RPG", "Simulation"));`
