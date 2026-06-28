# 🗃️ Analyse Comparative des Collections en Java

Choisir la bonne collection est crucial pour la performance et le comportement de votre jeu (gestion de stocks, listes d'achats, files d'attente d'événements). Ce module détaille le comportement de chaque structure avec des exemples concrets de comparaison.

---

## 1. Tableau de Complexité Temporelle (Notation Big-O)

Voici les performances théoriques des opérations principales pour chaque structure :

| Collection | Accès (`get(index)`) | Recherche (`contains`) | Insertion (Début/Fin) | Suppression | Ordre des éléments |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`ArrayList`** | **O(1)** | O(n) | O(n) à O(1) | O(n) | Conserve l'ordre d'insertion |
| **`LinkedList`** | O(n) | O(n) | **O(1)** | O(1) *(si noeud connu)* | Conserve l'ordre d'insertion |
| **`HashSet`** | N/A | **O(1)** | **O(1)** | **O(1)** | Aucun ordre (aléatoire) |
| **`TreeSet`** | N/A | O(log n) | O(log n) | O(log n) | Trié (ordre naturel / comparateur) |
| **`HashMap`** | N/A | **O(1)** *(par clé)* | **O(1)** | **O(1)** | Aucun ordre (aléatoire) |
| **`TreeMap`** | N/A | O(log n) *(par clé)* | O(log n) | O(log n) | Trié par les clés |

---

## 2. Démo Comportementale : List vs HashSet vs TreeSet

Que se passe-t-il si l'on insère des données identiques et dans le même ordre dans ces trois collections ?

### Code d'exemple comparatif
```java
import java.util.ArrayList;
import java.util.HashSet;
import java.util.TreeSet;

public class SetComparison
{
    public static void main(String[] args)
    {
        // Données d'entrée (contenant des doublons, non ordonnées)
        String[] data = { "Epée", "Potion", "Armure", "Potion", "Bouclier" };

        // 1. ArrayList (Conserve tout et dans l'ordre d'insertion)
        ArrayList<String> list = new ArrayList<>();
        
        // 2. HashSet (Supprime les doublons, ordre imprévisible/rapide)
        HashSet<String> hashSet = new HashSet<>();
        
        // 3. TreeSet (Supprime les doublons, trie par ordre alphabétique)
        TreeSet<String> treeSet = new TreeSet<>();

        for (String item : data)
        {
            list.add(item);
            hashSet.add(item);
            treeSet.add(item);
        }

        // Affichage des résultats
        System.out.println("ArrayList : " + list);
        System.out.println("HashSet   : " + hashSet);
        System.out.println("TreeSet   : " + treeSet);
    }
}
```

### Résultats dans la Console :
```text
ArrayList : [Epée, Potion, Armure, Potion, Bouclier]
HashSet   : [Bouclier, Potion, Epée, Armure]           <-- Plus de doublon, ordre désordonné
TreeSet   : [Armure, Bouclier, Epée, Potion]           <-- Plus de doublon, trié alphabétiquement (A, B, E, P)
```

---

## 3. Démo Comportementale : HashMap vs LinkedHashMap vs TreeMap

Si nous voulons lier des clés uniques à des valeurs (ex: Stock d'ingrédients), l'implémentation choisie modifie l'ordre d'itération.

### Code d'exemple comparatif
```java
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.TreeMap;

public class MapComparison
{
    public static void main(String[] args)
    {
        // 1. HashMap : Pas d'ordre, le plus performant
        HashMap<String, Integer> hashMap = new HashMap<>();
        
        // 2. LinkedHashMap : Conserve l'ordre d'insertion
        LinkedHashMap<String, Integer> linkedMap = new LinkedHashMap<>();
        
        // 3. TreeMap : Trie automatiquement par clés (alphabétique ici)
        TreeMap<String, Integer> treeMap = new TreeMap<>();

        // Remplissage identique
        InsertData(hashMap);
        InsertData(linkedMap);
        InsertData(treeMap);

        System.out.println("HashMap (Désordonné)  : " + hashMap);
        System.out.println("LinkedMap (Insertion) : " + linkedMap);
        System.out.println("TreeMap (Trié Clés)   : " + treeMap);
    }

    private static void InsertData(java.util.Map<String, Integer> map)
    {
        map.put("Or", 100);
        map.put("Bois", 25);
        map.put("Fer", 40);
        map.put("Herbe", 12);
    }
}
```

### Résultats dans la Console :
```text
HashMap (Désordonné)  : {Or=100, Bois=25, Herbe=12, Fer=40}
LinkedMap (Insertion) : {Or=100, Bois=25, Fer=40, Herbe=12}   <-- Reste dans l'ordre exact des .put()
TreeMap (Trié Clés)   : {Bois=25, Fer=40, Herbe=12, Or=100}   <-- Trié par B, F, H, O
```

---

## 4. Comment Java gère l'Unicité : `equals()` et `hashCode()`

C'est une question classique d'examen ou d'entretien : **Comment un `HashSet` sait-il qu'un objet est un doublon ?**

Java utilise un processus en deux étapes pour valider l'unicité d'une clé dans un `HashSet` ou `HashMap` :

1. **Calcul du `hashCode()`** : Java appelle la méthode `.hashCode()` sur l'objet. Cette méthode renvoie un entier (`int`) qui sert d'index de case mémoire (bucket). Si deux objets ont des hashCodes différents, Java sait qu'ils sont différents.
2. **Vérification par `equals()`** : Si deux objets ont le **même hashCode** (collision de hash), Java appelle alors la méthode `.equals()` pour comparer finement le contenu des deux objets. S'ils sont égaux, le doublon est rejeté.

### Le Piège des Objets Personnalisés
Si vous créez une classe personnalisée et la mettez dans un `HashSet` sans redéfinir ces deux méthodes, Java utilisera l'implémentation par défaut (qui compare les références d'adresses mémoires).

```java
import java.util.HashSet;
import java.util.Objects;

public class PlayerItem
{
    private String _id;
    private String _name;

    public PlayerItem(String id, String name)
    {
        _id = id;
        _name = name;
    }

    // Redéfinition indispensable pour que le HashSet comprenne l'égalité de contenu !
    @Override
    public boolean equals(Object o)
    {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        PlayerItem that = (PlayerItem) o;
        return Objects.equals(_id, that._id); // Egalité basée sur l'ID uniquement
    }

    @Override
    public int hashCode()
    {
        return Objects.hash(_id); // Hash calculé sur l'ID
    }
}
```

Si vous mettez deux objets `new PlayerItem("A1", "Potion")` différents en mémoire mais partageant le même ID dans un `HashSet`, le doublon sera correctement détecté et éliminé grâce à cette redéfinition !

---

## 5. Le Cas Particulier des Listes de Tableaux : `ArrayList<String[]>`

Dans les applications console (comme pour le rendu de grille dans `ConsoleUI.DrawTable`), vous verrez souvent ce type de structure :
```java
ArrayList<String[]> rows = new ArrayList<>();
```

### Le Piège Syntaxique Classique de l'Examen ⚠️
Un développeur C# a tendance à vouloir insérer les colonnes de données séparément comme s'il appelait une fonction à plusieurs paramètres, ou à vouloir faire des concaténations :
```java
// ❌ ERREUR DE COMPILATION
// Java ne possède pas de méthode add(String, String, String) sur ArrayList
rows.add(room.GetId(), room.GetType(), room.GetPrice()); 
```

**Pourquoi cela échoue ?**
La classe `ArrayList<E>` n'a que deux signatures pour la méthode `.add()` :
1. `.add(E element)` : ajoute un élément de type `E` à la fin de la liste.
2. `.add(int index, E element)` : insère un élément de type `E` à l'index spécifié.

Dans `ArrayList<String[]>`, l'élément générique `E` est un **tableau de String** (`String[]`). 
Si vous passez deux chaînes séparées par une virgule (`rows.add("A", "B")`), le compilateur Java pense que le premier argument `"A"` est l'index d'insertion. Comme `"A"` n'est pas un entier (`int`), la compilation échoue immédiatement avec une erreur indiquant qu'aucun type d'élément (`Element`) ne correspond.

### La Solution Correcte (Initialisation en ligne)
Vous devez instancier explicitement le tableau `String[]` à l'aide de la syntaxe `{}` lors de l'insertion dans la liste :

```java
//  CORRECT : On instancie un unique objet String[] qu'on ajoute à la liste
rows.add(new String[] {
    room.GetId(),
    room.GetType(),
    String.valueOf(room.GetPrice())
});
```
En écrivant `new String[] { ... }`, vous transmettez bien **un seul objet** (le tableau de lignes) à la méthode `.add(E)`, satisfaisant parfaitement le compilateur !

