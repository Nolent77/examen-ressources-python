# 💾 Persistance de Données : Sérialisation et JSON Manuel

Sauvegarder l'état du jeu est indispensable pour un jeu de gestion. Ce module explique comment persister des données sur le disque en mode déconnecté (sans internet et sans dépendance externe Maven/Gradle).

---

## 1. Lecture / Écriture Simple de Fichiers Texte (Java 11+)

Depuis Java 11, il n'est plus nécessaire d'écrire des dizaines de lignes de `BufferedReader` ou `FileWriter`. La classe `java.nio.file.Files` propose des méthodes ultra-KISS pour lire et écrire du texte brut en une seule ligne.

### Écrire du texte
```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileWriteExample
{
    public static void main(String[] args)
    {
        String content = "Or: 100\nJour: 5\n";
        try
        {
            // Écrit tout le texte d'un coup. Crée le fichier ou l'écrase s'il existe.
            Files.writeString(Path.of("savegame.txt"), content);
            System.out.println("Fichier sauvegardé.");
        }
        catch (IOException e)
        {
            System.out.println("Erreur d'écriture : " + e.getMessage());
        }
    }
}
```

### Lire du texte
```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

public class FileReadExample
{
    public static void main(String[] args)
    {
        try
        {
            // Lit l'intégralité du fichier sous forme d'une seule String
            String content = Files.readString(Path.of("savegame.txt"));
            System.out.println("Contenu du fichier :\n" + content);
        }
        catch (IOException e)
        {
            System.out.println("Fichier introuvable ou illisible : " + e.getMessage());
        }
    }
}
```

---

## 2. La Sérialisation Binaire Native (`Serializable`)

La sérialisation native de Java permet de convertir un objet entier en flux d'octets et de l'écrire dans un fichier. C'est l'approche reine pour les examens car elle gère automatiquement les listes et les dictionnaires imbriqués sans aucun parsing manuel.

### Le Rôle de `serialVersionUID`
C'est un identifiant de version unique pour la classe. Si vous modifiez la classe (ajout d'un champ par exemple) après avoir sauvegardé un fichier, Java refusera de lire l'ancien fichier s'il détecte un désaccord de UID. Déclarer explicitement cette variable stabilise la compatibilité :
```java
private static final long serialVersionUID = 1L;
```

### Le mot-clé `transient` (Ignorer des champs)
Dans vos classes de jeu, certains objets ne doivent ou ne peuvent pas être sauvegardés sur le disque (par exemple une instance de `Scanner`, une connexion réseau, ou une référence à un composant d'interface). 

Marquez ces variables avec le mot-clé **`transient`**. Java les ignorera complètement lors de la sauvegarde et leur attribuera la valeur par défaut (`null`, `0` ou `false`) lors de la désérialisation.

```java
import java.io.Serializable;
import java.util.Scanner;

public class GameEngine implements Serializable
{
    private static final long serialVersionUID = 1L;

    private int _score;
    
    // Le Scanner ne peut pas être sérialisé sur disque !
    // transient empêche l'écriture et évite une exception NotSerializableException.
    private transient Scanner _inputScanner; 

    public GameEngine()
    {
        _score = 0;
        _inputScanner = new Scanner(System.in);
    }
}
```

---

## 3. Génération et Parsing Manuel de JSON (Sans Dépendances)

Certains examinateurs refusent le format binaire de la sérialisation et exigent un format texte structuré lisible comme le JSON. N'ayant pas accès à des bibliothèques comme GSON ou Jackson, voici comment le gérer manuellement.

### 1. Sérialisation manuelle en JSON
Pour écrire du JSON, la méthode la plus propre est d'ajouter une méthode `.ToJson()` dans vos classes de données en utilisant `StringBuilder`.

```java
import java.util.HashMap;

public class GameData
{
    private int _gold = 150;
    private int _day = 2;
    private HashMap<String, Integer> _inventory = new HashMap<>();

    public GameData()
    {
        _inventory.put("Herb", 5);
        _inventory.put("Mushroom", 3);
    }

    public String ToJson()
    {
        StringBuilder sb = new StringBuilder();
        sb.append("{\n");
        sb.append("  \"gold\": ").append(_gold).append(",\n");
        sb.append("  \"day\": ").append(_day).append(",\n");
        sb.append("  \"inventory\": {\n");
        
        int index = 0;
        for (var entry : _inventory.entrySet())
        {
            sb.append("    \"").append(entry.getKey()).append("\": ").append(entry.getValue());
            if (index < _inventory.size() - 1)
            {
                sb.append(",");
            }
            sb.append("\n");
            index++;
        }
        
        sb.append("  }\n");
        sb.append("}");
        return sb.toString();
    }
}
```

**Résultat du `.ToJson()` écrit sur disque :**
```json
{
  "gold": 150,
  "day": 2,
  "inventory": {
    "Herb": 5,
    "Mushroom": 3
  }
}
```

### 2. Désérialisation manuelle (Parsing Plat)
Si le JSON sauvegardé est plat (sans objets imbriqués), son parsing est aisé en nettoyant les caractères indésirables :

```java
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.HashMap;

public class SimpleJsonParser
{
    public static HashMap<String, String> ParseSimpleJson(String filepath) throws IOException
    {
        String raw = Files.readString(Path.of(filepath));
        
        // Nettoyer les accolades et retours chariots
        raw = raw.replace("{", "").replace("}", "").replace("\r", "").trim();
        String[] lines = raw.split("\n");

        HashMap<String, String> dataMap = new HashMap<>();
        for (String line : lines)
        {
            if (!line.contains(":")) continue;
            
            String[] parts = line.split(":");
            // Retirer les guillemets et espaces des clés/valeurs
            String key = parts[0].replace("\"", "").trim();
            String value = parts[1].replace("\"", "").replace(",", "").trim();
            
            dataMap.put(key, value);
        }
        
        return dataMap;
    }
}
```

Pour charger les données :
```java
HashMap<String, String> data = SimpleJsonParser.ParseSimpleJson("save.json");
int gold = Integer.parseInt(data.get("gold"));
int day = Integer.parseInt(data.get("day"));
```
