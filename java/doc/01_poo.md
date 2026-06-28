# 🏛️ La Programmation Orientée Objet (POO) en Java

Ce module explore en détail les concepts de la POO en Java, en mettant l'accent sur les différences par rapport au C#.

---

## 1. Structure de Classe et Absence de Propriétés

En C#, vous utilisez couramment les propriétés automatiques :
```csharp
// C#
public class Player
{
    public string Name { get; private set; }
    public int Gold { get; set; }
}
```

En Java, **les propriétés natives n'existent pas**. On doit utiliser le pattern d'encapsulation classique avec des champs privés et des méthodes d'accès (Getters et Setters) explicites :
```java
// Java
public class Player
{
    private String _name;
    private int _gold;

    public Player(String name, int gold)
    {
        _name = name;
        _gold = gold;
    }

    // Getter (lecture seule pour le nom)
    public String GetName()
    {
        return _name;
    }

    // Getter pour l'or
    public int GetGold()
    {
        return _gold;
    }

    // Setter pour l'or avec logique de validation
    public void SetGold(int value)
    {
        if (value >= 0)
        {
            _gold = value;
        }
    }
}
```

---

## 2. Le Cycle de vie de l'objet et les Constructeurs

### Ordre d'Initialisation
Lorsqu'un objet est créé via `new MyClass()`, Java suit cet ordre d'exécution :
1. **Initialisation des champs static** (une seule fois, au chargement de la classe).
2. **Initialisation des champs d'instance** à leurs valeurs par défaut (`0`, `false`, `null`) ou valeurs définies en ligne.
3. **Appel du constructeur parent** (`super()`).
4. **Appel du constructeur actuel** (corps du constructeur).

### Le mot-clé `super(...)`
En Java, si une classe hérite d'une autre, le constructeur enfant **doit appeler** le constructeur parent via le mot-clé `super(...)`.
> [!IMPORTANT]
> L'appel à `super()` doit obligatoirement être la **première ligne d'instruction** dans le constructeur de la classe fille.

```java
public class Item
{
    private String _name;

    public Item(String name)
    {
        _name = name;
    }
}

public class Potion extends Item
{
    private int _healPower;

    public Potion(String name, int healPower)
    {
        super(name); // CORRECT : Toujours en première ligne
        _healPower = healPower;
        
        // super(name); ❌ ERREUR DE COMPILATION si placé ici
    }
}
```

---

## 3. L'Héritage (`extends`) et le Polymorphisme

### Mots-clés Clés
- **`extends`** : Utilisé pour hériter d'une classe (Java ne supporte que l'héritage simple de classe).
- **`@Override`** : C'est une annotation en Java. Contrairement au C# où le mot-clé `override` est obligatoire pour redéfinir une méthode, en Java, la redéfinition se fait simplement en réécrivant une méthode ayant la même signature exacte. L'annotation `@Override` n'est pas techniquement obligatoire pour compiler, mais elle est fortement recommandée car elle demande au compilateur de valider que la méthode parente existe bien (évite les erreurs de frappe).
- **`final`** (sur une méthode/classe) : Équivalent de `sealed` en C#. Une classe `final` ne peut pas avoir de sous-classes. Une méthode `final` ne peut pas être redéfinie.

```java
public class Unit
{
    public void Attack()
    {
        System.out.println("L'unité attaque avec force standard.");
    }
}

public class Archer extends Unit
{
    @Override // Valide que la signature correspond à Unit.Attack()
    public void Attack()
    {
        System.out.println("L'archer tire une flèche à distance !");
    }
}
```

---

## 4. Classes Abstraites vs Interfaces

| Caractéristique | Classe Abstraite (`abstract class`) | Interface (`interface`) |
| :--- | :--- | :--- |
| **Héritage** | Héritage simple (une seule classe parente) | Implémentation multiple (plusieurs interfaces) |
| **Champs** | Peut posséder des champs d'instance (`private int _x`) | Uniquement des constantes statiques (`public static final`) |
| **Constructeur** | Peut avoir des constructeurs (appelés par `super`) | Aucun constructeur |
| **Méthodes implémentées** | Oui, normales ou statiques | Oui (via le mot-clé `default` depuis Java 8) |

### Exemple de Classe Abstraite
```java
public abstract class Entity
{
    private int _x, _y;

    public Entity(int x, int y)
    {
        _x = x;
        _y = y;
    }

    // Méthode concrète partagée
    public void Move(int dx, int dy)
    {
        _x += dx;
        _y += dy;
    }

    // Méthode abstraite obligatoire à redéfinir dans les sous-classes
    public abstract void Render();
}
```

### Exemple d'Interface (avec méthode par défaut `default`)
Depuis Java 8, une interface peut héberger du code par défaut grâce au mot-clé `default`. C'est utile pour ajouter des fonctionnalités transversales sans casser les implémentations existantes.

```java
public interface IDamageable
{
    void TakeDamage(int amount);

    // Méthode par défaut (avec corps implémenté !)
    default void Heal(int amount)
    {
        System.out.println("Soin générique de " + amount + " HP.");
    }
}

public class Hero implements IDamageable
{
    private int _hp = 100;

    @Override
    public void TakeDamage(int amount)
    {
        _hp -= amount;
    }
    
    // Heal() est automatiquement disponible sans avoir besoin de la réécrire !
}
```

---

## 5. Signatures de Méthode : Surcharge vs Redéfinition

- **Surcharge (`Overload`)** : Définir plusieurs méthodes dans la même classe ayant le même nom mais des **paramètres différents** (type, ordre ou nombre).
- **Redéfinition (`Override`)** : Remplacer l'implémentation d'une méthode de la classe parente dans la classe fille. La signature (nom, paramètres et type de retour) doit être **strictement identique**.

```java
public class Calculator
{
    // Surcharge 1
    public int Add(int a, int b) { return a + b; }

    // Surcharge 2
    public double Add(double a, double b) { return a + b; }
}
```

---

## 6. Portée et Visibilité : Tableau Récapitulatif

Java utilise 4 niveaux d'accessibilité. Le niveau par défaut (sans mot-clé) est souvent une source de surprise pour les développeurs C#.

| Modificateur | Même Classe | Même Package | Sous-classe (Autre Package) | Partout ailleurs |
| :--- | :--- | :--- | :--- | :--- |
| `private` | Oui | Non | Non | Non |
| *(aucun)* (Default) | Oui | Oui | Non | Non |
| `protected` | Oui | Oui | Oui | Non |
| `public` | Oui | Oui | Oui | Oui |

> [!TIP]
> Si vous voulez le comportement de `protected` en C# (accessible uniquement dans la classe et ses enfants, n'importe où dans le code), écrivez `protected` en Java. Mais sachez qu'il sera aussi visible par toutes les autres classes du même package.

---

## 7. Classes Internes et Classes Statiques Imbriquées

En Java, vous pouvez définir une classe dans une autre. Il existe deux types d'imbrications très différents :

### 1. Classe Imbriquée Statique (`static class Inner`)
Elle se comporte exactement comme une classe normale de premier niveau, mais son nom est lié à la classe externe. Elle n'a pas accès aux variables d'instance de la classe externe. C'est l'équivalent des classes imbriquées standards en C#.

```java
public class Dungeon
{
    private String _name;

    // Classe imbriquée statique
    public static class Room
    {
        private int _area;

        public Room(int area)
        {
            _area = area;
            // _name = "Salle"; ❌ IMPOSSIBLE : Pas d'accès aux membres d'instance de Dungeon !
        }
    }
}

// Utilisation :
Dungeon.Room room = new Dungeon.Room(20);
```

### 2. Classe Interne Non-Statique (`class Inner`)
Elle possède un lien implicite vers l'instance de la classe externe qui l'a créée. Elle peut accéder directement à tous ses champs privés. Pour l'instancier, il faut impérativement une instance de la classe externe.

```java
public class Character
{
    private String _name = "Héros";

    // Classe interne (non statique)
    public class Bag
    {
        public void ShowOwner()
        {
            // Accède directement à _name de la classe parente Character !
            System.out.println("Ce sac appartient à " + _name); 
        }
    }
}

// Utilisation :
Character hero = new Character();
Character.Bag bag = hero.new Bag(); // Syntaxe spéciale de création !
bag.ShowOwner();
```

> [!WARNING]
> Dans un jeu console, privilégiez toujours les **classes statiques imbriquées** (`static class`) pour éviter les fuites de mémoire et les syntaxes de création complexes.
