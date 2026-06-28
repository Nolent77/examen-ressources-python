# Algorithmes Essentiels pour le Jeu Console

Ce guide présente les concepts algorithmiques et mathématiques de base indispensables pour le développement de jeux vidéo en console en Java.

---

## 1. Tableaux Bidimensionnels (Grilles 2D)

Une carte de jeu console est souvent représentée par un tableau de caractères à deux dimensions : `char[][]`.

### Déclaration et Initialisation
```java
// Grille de 5 lignes et 10 colonnes
char[][] map = new char[5][10];

// Remplissage initial
for (int y = 0; y < map.length; y++)
{
    for (int x = 0; x < map[y].length; x++)
    {
        map[y][x] = '.'; // Sol
    }
}
```

### Vérification des Limites (Borders check)
Avant d'accéder à `map[y][x]`, vérifiez toujours que les coordonnées restent à l'intérieur de la grille pour éviter une exception `ArrayIndexOutOfBoundsException` :
```java
public static boolean IsInBounds(char[][] map, int x, int y)
{
    return y >= 0 && y < map.length && x >= 0 && x < map[y].length;
}
```

---

## 2. Mathématiques de Combat & Réduction par l'Armure

Dans la plupart des RPG, les dégâts infligés dépendent de l'armure de la cible. Une formule courante (utilisée dans Warcraft 3 ou League of Legends) pour le multiplicateur de réduction de dégâts est :

```
Multiplicateur = 100 / (100 + Armure)
Dégâts finaux = Dégâts bruts * Multiplicateur
```

### Exemple d'implémentation
```java
public static double CalculateDamage(double rawDamage, double armor, boolean isCrit)
{
    double multiplier = 100.0 / (100.0 + armor);
    double finalDamage = rawDamage * multiplier;
    
    if (isCrit)
    {
        finalDamage *= 2.0; // Double les dégâts si coup critique
    }
    return finalDamage;
}
```

---

## 3. Probabilités & RNG (Jets de dés)

Pour déterminer si un sort de contrôle (comme un étourdissement ou un gel) réussit ou si une attaque rate, on effectue un tirage de probabilité.

### Algorithme de jet de dés sur 100
1. Générez une valeur aléatoire décimale comprise entre `0.0` (inclus) et `100.0` (exclus) à l'aide de `Random.nextDouble() * 100.0`.
2. Si cette valeur est strictement inférieure au taux de chance (ex: `35.0` pour 35%), l'effet réussit.

```java
import java.util.Random;

public static boolean RollCheck(double chancePercentage)
{
    Random rand = new Random();
    double roll = rand.nextDouble() * 100.0;
    return roll < chancePercentage;
}
```

---

## 4. Sélection Aléatoire Pondérée (Weighted Loot)

Pour générer du butin équilibré (ex: Commun 70%, Rare 25%, Légendaire 5%).

### Algorithme de la Soustraction Cumulative
1. Calculer la somme totale de tous les poids.
2. Générer un nombre aléatoire entre `0` (inclus) et la `somme des poids` (exclus).
3. Parcourir les éléments en soustrayant le poids de chaque élément de la valeur aléatoire. Dès que la valeur devient inférieure ou égale à 0, l'élément courant est sélectionné.

```java
class LootItem
{
    String name;
    int weight; // Poids/probabilité relative
    
    public LootItem(String name, int weight)
    {
        this.name = name;
        this.weight = weight;
    }
}

public LootItem GetRandomLoot(LootItem[] items)
{
    int totalWeight = 0;
    for (LootItem item : items) totalWeight += item.weight;
    
    Random rand = new Random();
    int value = rand.nextInt(totalWeight);
    
    for (LootItem item : items)
    {
        if (value < item.weight)
        {
            return item;
        }
        value -= item.weight;
    }
    return items[0]; // Sécurité
}
```

---

## 5. Distances sur Grille (Manhattan vs Euclidienne)

Dans un système de grille carrée où les déplacements se font uniquement sur les 4 axes cardinaux (Haut, Bas, Gauche, Droite) sans diagonale, on mesure la distance à l'aide de la **Distance de Manhattan**.

```
Distance Manhattan = |x1 - x2| + |y1 - y2|
```

```java
public static int GetManhattanDistance(int x1, int y1, int x2, int y2)
{
    return Math.abs(x1 - x2) + Math.abs(y1 - y2);
}
```
Si les déplacements en diagonale sont autorisés, utilisez la distance euclidienne standard (`Math.sqrt`).

---

## 6. Algorithme de Parcours en Largeur (BFS) pour la Recherche de Chemin

Le parcours en largeur (Breadth-First Search) permet de trouver le chemin le plus court ou simplement de tester l'existence d'une connexion entre un point A (Joueur) et un point B (Sortie) dans une grille comportant des obstacles.

### Fonctionnement du BFS
1. Utilise une file (`Queue`) pour stocker les coordonnées à explorer.
2. Utilise un ensemble ou un tableau de booléens (`visited[][]`) pour éviter de repasser plusieurs fois sur la même case.
3. À chaque étape, extrait la case en tête de file, vérifie si c'est la destination, puis insère ses 4 voisins valides non visités dans la file.

```java
import java.util.LinkedList;
import java.util.Queue;

class Point
{
    int x, y;
    public Point(int x, int y)
    {
        this.x = x;
        this.y = y;
    }
}

public static boolean HasPath(char[][] map, Point start, Point end)
{
    int rows = map.length;
    int cols = map[0].length;
    boolean[][] visited = new boolean[rows][cols];
    
    Queue<Point> queue = new LinkedList<>();
    queue.add(start);
    visited[start.y][start.x] = true;
    
    // Déplacements possibles : Droite, Gauche, Bas, Haut
    int[] dx = {1, -1, 0, 0};
    int[] dy = {0, 0, 1, -1};
    
    while (!queue.isEmpty())
    {
        Point curr = queue.poll();
        
        // Cible atteinte
        if (curr.x == end.x && curr.y == end.y)
        {
            return true;
        }
        
        // Exploration des 4 voisins
        for (int i = 0; i < 4; i++)
        {
            int nx = curr.x + dx[i];
            int ny = curr.y + dy[i];
            
            // Validation du voisin
            if (ny >= 0 && ny < rows && nx >= 0 && nx < cols)
            {
                if (!visited[ny][nx] && map[ny][nx] != '#')
                {
                    visited[ny][nx] = true;
                    queue.add(new Point(nx, ny));
                }
            }
        }
    }
    return false;
}
```
