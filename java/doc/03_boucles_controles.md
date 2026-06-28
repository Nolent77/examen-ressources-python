# 🔁 Structures de Contrôle et Boucles en Profondeur

Ce module aborde les structures algorithmiques de Java, en mettant l'accent sur les spécificités de la syntaxe moderne (Switch Expressions) et la gestion des flux complexes (boucles imbriquées et étiquetées).

---

## 1. Les Différents Types de Boucles

Java possède quatre types de boucles principaux.

### 1. La boucle `for` classique (et variables complexes)
Elle permet d'exécuter un bloc un nombre de fois déterminé. Vous pouvez déclarer et modifier plusieurs variables d'index de même type séparées par des virgules dans ses clauses :

```java
// Boucle avec double index convergents
for (int i = 0, j = 10; i < j; i++, j--)
{
    System.out.println("i = " + i + ", j = " + j);
}
```

### 2. La boucle `for-each` (parcours de collections)
Utilisée pour parcourir des tableaux ou n'importe quelle classe implémentant `Iterable` (comme `ArrayList`, `HashSet`).
```java
String[] items = { "Herb", "Mushroom", "Elixir" };
for (String item : items) // Se lit : "pour chaque String item dans items"
{
    System.out.println("Objet : " + item);
}
```

### 3. La boucle `while` (tant que)
Idéale pour la boucle principale de votre jeu console (Game Loop) dont le nombre d'itérations n'est pas connu à l'avance.
```java
boolean isRunning = true;
while (isRunning)
{
    // Mettre à jour le jeu
    // Lire la saisie du joueur
    // Si saisie == quitter -> isRunning = false;
}
```

### 4. La boucle `do-while` (faire... tant que)
Garantit que le code à l'intérieur s'exécute **au moins une fois** avant que la condition ne soit évaluée. Parfait pour valider une saisie utilisateur récurrente.
```java
int choice;
do
{
    System.out.print("Choisissez une option valide (1-3) : ");
    choice = scanner.nextInt();
} while (choice < 1 || choice > 3);
```

---

## 2. Les Labels (Étiquettes) pour les Flux Complexes

Dans un jeu console, vous aurez souvent une architecture de boucles imbriquées (la boucle de jeu principale, à l'intérieur de laquelle tourne une boucle de menu, qui elle-même contient un `switch` de saisie).

Si vous voulez interrompre immédiatement la boucle principale de l'application depuis le menu interne, un simple `break` ne suffira pas car il ne casse que le bloc le plus interne (le switch ou la boucle de saisie).

Java permet de nommer vos boucles avec un **Label** pour y appliquer un `break` ou un `continue` direct.

### Exemple de Menu de Jeu Imbriqué
```java
public class MenuSystem
{
    public static void main(String[] args)
    {
        // Déclaration du label sur la boucle principale
        gameLoop:
        while (true)
        {
            System.out.println("\n=== NOUVEAU TOUR ===");
            
            while (true) // Boucle de saisie
            {
                System.out.print("Entrez une commande (passer, quitter) : ");
                String cmd = scanner.nextLine().trim();

                if (cmd.equalsIgnoreCase("passer"))
                {
                    // Casse la boucle de saisie interne pour passer au tour suivant (boucle externe)
                    break; 
                }
                else if (cmd.equalsIgnoreCase("quitter"))
                {
                    // Casse directement la boucle principale étiquetée "gameLoop"
                    break gameLoop; 
                }
            }
        }
        System.out.println("Fin du programme.");
    }
}
```

---

## 3. L'Expression `switch` Moderne (Java 14+)

Java a considérablement modernisé son instruction `switch`. Vous pouvez désormais l'utiliser sous deux formes.

### Forme 1 : La syntaxe Fléchée (`->`)
Elle remplace les `:` traditionnels et supprime l'obligation d'écrire `break` (le compilateur n'exécute que le cas correspondant, évitant l'effet de "chute" accidentel).

```java
switch (command)
{
    case "acheter", "buy" -> System.out.println("Ouverture du magasin...");
    case "vendre"         -> System.out.println("Vente d'objets...");
    case "quitter"        -> System.out.println("Fermeture...");
    default               -> System.out.println("Commande inconnue.");
}
```

### Forme 2 : Le Switch Expression (Retour de valeur)
Vous pouvez affecter directement le résultat d'un switch à une variable. Si un cas nécessite un bloc de code avec plusieurs instructions, on utilise le mot-clé **`yield`** pour retourner la valeur.

```java
int goldCost = switch (potionType)
{
    case "Soin" -> 25;
    case "Mana" -> 40;
    case "Vigueur" -> {
        System.out.println("Calcul d'un prix spécial pour la potion de Vigueur...");
        int base = 50;
        yield base + 10; // Retourne 60
    }
    default -> 0; // Obligatoire si tous les cas ne sont pas couverts
};
```

> [!WARNING]
> Lorsque vous utilisez le switch comme expression (qui affecte une variable ou qui est retourné par une fonction), le cas `default` est **obligatoire** (sauf si vous swtichez sur un type `enum` dont tous les cas possibles sont déjà explicitement couverts).
