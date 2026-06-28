# 🧵 Gestion des Chaînes de Caractères et StringBuilder

La manipulation efficace du texte est la clé de voûte de toute interface console. Ce module détaille le fonctionnement interne de Java et vous donne les outils pour formater de beaux tableaux de bord de jeu sans souffrir de ralentissements.

---

## 1. L'Immuabilité et le Concept du String Pool

En Java, l'objet `String` est **immuable** : une fois créé, son contenu ne peut pas être modifié en mémoire.

### Pourquoi est-ce important ?
Lorsque vous faites :
```java
String text = "Or";
text = text + " de Potion";
```
Java ne modifie pas la chaîne existante. Il effectue les actions suivantes :
1. Crée un objet String `"Or"`.
2. Crée un objet String `" de Potion"`.
3. Alloue un troisième objet String en mémoire contenant `"Or de Potion"` et fait pointer la référence `text` vers celui-ci.
Les objets intermédiaires inutilisés seront nettoyés plus tard par le Garbage Collector (GC).

### Le String Pool (Mémoire Optimisée)
Pour économiser la mémoire, Java stocke les chaînes littérales dans une zone spéciale appelée **String Pool**.
```java
String a = "Test";
String b = "Test";
String c = new String("Test"); // Force la création d'un nouvel objet hors du pool

System.out.println(a == b); //  true ! Ils pointent vers la même adresse dans le pool.
System.out.println(a == c); // ❌ false ! 'c' est une instance séparée en dehors du pool.
System.out.println(a.equals(c)); //  true ! Car le contenu textuel est identique.
```
> [!IMPORTANT]
> Pour cette raison, n'utilisez **jamais** `==` pour comparer des chaînes en Java. Utilisez systématiquement `.equals()` ou `.equalsIgnoreCase()`.

---

## 2. StringBuilder : Performances comparées

Si vous devez concaténer des chaînes de manière répétitive (par exemple pour construire une carte 2D ou un tableau de statistiques de 50 lignes dans la console), la concaténation classique avec `+` va saturer la mémoire et ralentir le jeu.

### Le Benchmark Comparatif (Exemple Conceptuel)
Pour assembler 10 000 morceaux de texte :

**Approche Inefficace (`+`)**
```java
String result = "";
for (int i = 0; i < 10000; i++)
{
    result += "*"; // 10 000 allocations d'objets en mémoire ! (lent, ~150ms)
}
```

**Approche Performante (`StringBuilder`)**
```java
StringBuilder builder = new StringBuilder();
for (int i = 0; i < 10000; i++)
{
    builder.append("*"); // Modification directe d'un buffer interne mutable (~1ms)
}
String result = builder.toString();
```

### Méthodes Utiles de `StringBuilder`
- `append(AnyType val)` : Ajoute du texte ou une variable de n'importe quel type à la fin.
- `insert(int offset, String str)` : Insère du texte à une position précise.
- `delete(int start, int end)` : Supprime les caractères entre l'index `start` (inclus) et `end` (exclus).
- `reverse()` : Inverse l'ordre de la chaîne.
- `toString()` : Convertit le buffer en chaîne de caractères classique.

---

## 3. Méthodes Clés de la classe `String`

Voici un aide-mémoire des méthodes indispensables pour analyser les commandes tapées par le joueur :

```java
String input = "  Acheter Potion de Soin 3  ";

// 1. Nettoyer les espaces de début et de fin
String cleanInput = input.trim(); // "Acheter Potion de Soin 3"

// 2. Détecter le début ou la fin
boolean isBuyCommand = cleanInput.startsWith("Acheter"); // true
boolean isNumericEnd = cleanInput.endsWith("3"); // true

// 3. Trouver la position d'un caractère ou d'un mot
int potionIndex = cleanInput.indexOf("Potion"); // 8 (renvoie -1 si absent)

// 4. Extraire du texte (substring)
// Note: substring(start, end) -> 'end' est exclusif
String commandType = cleanInput.substring(0, 7); // Extrait "Acheter" (index 0 à 6)

// 5. Remplacer du texte
String corrected = cleanInput.replace("Soin", "Mana"); // "Acheter Potion de Mana 3"

// 6. Découper une ligne en morceaux (Split)
String[] parts = cleanInput.split(" "); 
// parts = ["Acheter", "Potion", "de", "Soin", "3"]

// 7. Joindre des éléments avec un séparateur
String joined = String.join(" - ", "Or", "Bois", "Fer"); // "Or - Bois - Fer"
```

---

## 4. Alignement et Formatage (Création de Tableaux de Bord)

Pour faire un beau jeu de gestion console, vos données doivent être bien alignées dans des colonnes de taille fixe.

Java propose la méthode `String.format()` (qui renvoie une chaîne) et `System.out.printf()` (qui écrit directement dans la console). Les deux utilisent la même syntaxe de formatage.

### Les Spécificateurs de Format
- `%s` : Chaîne de caractères
- `%d` : Entier décimal (`int`, `long`)
- `%f` : Nombre à virgule flottante (`float`, `double`)
- `%n` : Retour à la ligne universel (préférable à `\n` sous Windows)

### Alignement et Padding
Vous pouvez spécifier la largeur d'une colonne en insérant un nombre après le signe `%` :

- `%-15s` : Aligne le texte à **gauche** sur une largeur fixe de 15 caractères (remplit de blancs à droite).
- `%10d` : Aligne l'entier à **droite** sur une largeur de 10 caractères (remplit de blancs à gauche).
- `%05d` : Aligne à droite sur 5 chiffres et remplit les espaces vides par des **zéros** (ex: `00042`).
- `%.2f` : Affiche un nombre décimal avec exactement **2 chiffres après la virgule** (ex: `12.3456` -> `12.35`).

### Exemple Concret : Un tableau de stock propre
```java
public class TableRenderer
{
    public static void main(String[] args)
    {
        // En-tête de tableau
        System.out.printf("%-15s | %-10s | %-10s%n", "NOM", "STOCK", "PRIX UNIT.");
        System.out.println("----------------------------------------------");

        // Lignes de données
        System.out.printf("%-15s | %-10d | %-10.2f GP%n", "Herbe Bleue", 45, 12.50);
        System.out.printf("%-15s | %-10d | %-10.2f GP%n", "Champignon", 5, 8.00);
        System.out.printf("%-15s | %-10d | %-10.2f GP%n", "Corne Dragon", 120, 150.00);
    }
}
```

**Sortie console obtenue :**
```text
NOM             | STOCK      | PRIX UNIT.
----------------------------------------------
Herbe Bleue     | 45         | 12,50      GP
Champignon      | 5          | 8,00       GP
Corne Dragon    | 120        | 150,00     GP
```
*(Grâce aux largeurs fixes, tout est parfaitement aligné verticalement, peu importe la taille du nom des objets)*.
