import java.util.LinkedList;
import java.util.Queue;
import java.util.Random;

/// <summary>
/// Simple representation of a 2D Point on a grid.
/// </summary>
class GridPosition
{
    private int _x;
    private int _y;

    /// <summary>
    /// Initializes a new instance of the GridPosition class.
    /// </summary>
    public GridPosition(int x, int y)
    {
        _x = x;
        _y = y;
    }

    /// <summary>
    /// Gets the X coordinate.
    /// </summary>
    public int GetX() { return _x; }

    /// <summary>
    /// Gets the Y coordinate.
    /// </summary>
    public int GetY() { return _y; }
}

/// <summary>
/// Algorithmic practice focused on game math, combat formulas, RNG mechanics, and grid navigation.
/// </summary>
public class GameMathExercise
{
    private static final Random _random = new Random();

    // 2D Map representation: # = Wall, . = Path, P = Player, E = Exit
    private static final char[][] _map = {
        {'#', '#', '#', '#', '#', '#', '#', '#', '#', '#'},
        {'#', 'P', '.', '.', '.', '.', '#', '.', 'E', '#'},
        {'#', '.', '#', '.', '#', '#', '.', '#', '.', '#'},
        {'#', '.', '.', '.', '#', '.', '.', '.', '.', '#'},
        {'#', '#', '#', '#', '#', '#', '#', '#', '#', '#'}
    };

    /// <summary>
    /// Entry point of the game math and navigation exercise.
    /// </summary>
    public static void main(String[] args)
    {
        ConsoleUI.Clear();
        ConsoleUI.DrawHeader("Game Math & Navigation", ConsoleUI.CYAN);

        // --- 1. Combat Math: Armor and Critical hits ---
        System.out.println("\n--- 1: CALCUL DE DEGATS DE COMBAT (Armure & Coups Critiques) ---");
        // Raw damage: 50 | Armor: 30 | Crit: true
        double finalDamage = CalculateCombatDamage(50.0, 30.0, true);
        System.out.printf("Attaque critique de 50.0 degats bruts contre 30.0 armure : %.2f degats effectifs.%n", finalDamage);

        // --- 2. Probability Math: Status effects rolls ---
        System.out.println("\n--- 2: PROBABILITE D'EFFET DE STATUT (Jet de Des 35%) ---");
        int attempts = 5;
        double freezeChance = 35.0; // 35% chance
        for (int i = 1; i <= attempts; i++)
        {
            boolean trigger = RollProbabilityCheck(freezeChance);
            String result = trigger 
                ? ConsoleUI.BLUE + "CONGELÉ !" + ConsoleUI.RESET 
                : ConsoleUI.YELLOW + "Rate" + ConsoleUI.RESET;
            System.out.printf("Tentative %d (Chances: %.0f%%) -> Statut: %s%n", i, freezeChance, result);
        }

        // --- 3. Grid Math: Manhattan distance check ---
        System.out.println("\n--- 3: DEPISTAGE SENTINELLE (Distance Manhattan) ---");
        GridPosition playerPos = new GridPosition(1, 1);
        GridPosition towerPos = new GridPosition(4, 2);
        int detectionRange = 4;
        
        int distance = GetManhattanDistance(playerPos, towerPos);
        boolean detected = distance <= detectionRange;
        String detectionStatus = detected 
            ? ConsoleUI.RED + "ALERTE ! Joueur repere !" + ConsoleUI.RESET 
            : ConsoleUI.GREEN + "RAS. Furtif." + ConsoleUI.RESET;
            
        System.out.printf("Joueur à (1,1) | Tour de Garde à (4,2) | Portee de vision: %d%n", detectionRange);
        System.out.printf("Distance de Manhattan: %d -> Statut: %s%n", distance, detectionStatus);

        // --- 4. Grid Algorithms: BFS path check ---
        System.out.println("\n--- 4: ALGORITHME D'EVASION LABYRINTHE (BFS Pathfinding) ---");
        GridPosition exitPos = new GridPosition(8, 1);
        boolean canEscape = HasPathToExit(_map, playerPos, exitPos);
        if (canEscape)
        {
            System.out.println(ConsoleUI.GREEN + "SUCCÈS : Un chemin libre existe vers la sortie E (8,1) !" + ConsoleUI.RESET);
        }
        else
        {
            System.out.println(ConsoleUI.RED + "ÉCHEC : Aucun chemin possible (bloqué par des murs) !" + ConsoleUI.RESET);
        }

        InputHelper.PressEnterToContinue();
    }

    /// <summary>
    /// Computes combat damage after armor reduction. Crit doubles the final output.
    /// </summary>
    private static double CalculateCombatDamage(double rawDamage, double enemyArmor, boolean isCrit)
    {
        // ==========================================
        // TODO 1: CALCUL DE DÉGÂTS (COMBAT MATH)
        // CONTEXTE : Calcul des dégâts appliqués à un monstre prenant en compte son armure.
        // CONSIGNE :
        //   1. Calculez les dégâts atténués par l'armure à l'aide de la formule :
        //      degatsAttenues = rawDamage * (100.0 / (100.0 + enemyArmor))
        //   2. Si 'isCrit' est vrai (coup critique), multipliez le résultat de l'atténuation par 2.0.
        //   3. Retournez les dégâts finaux.
        // ENTRÉE : double rawDamage, double enemyArmor, boolean isCrit.
        // RETOUR : double degats effectifs finaux.
        // ==========================================
        double damageReduced = rawDamage * (100.0 / (100.0 + enemyArmor));
        if (isCrit)
        {
            damageReduced *= 2.0;
        }
        return damageReduced;
    }

    /// <summary>
    /// Simulates a dice roll to check if an effect triggers based on a probability percent.
    /// </summary>
    private static boolean RollProbabilityCheck(double chancePercentage)
    {
        // ==========================================
        // TODO 2: JET DE DÉS ET PROBABILITÉS (RNG MATH)
        // CONTEXTE : Déterminer si un effet de statut (poison, gel) ou une esquive réussit.
        // CONSIGNE : Tirez un réel aléatoire compris dans l'intervalle [0.0, 100.0[.
        //            Si ce nombre est inférieur à 'chancePercentage', retournez true, sinon false.
        // ENTRÉE : double chancePercentage (ex: 35.0 pour 35% de chances).
        // RETOUR : boolean indiquant le succès du jet.
        // TECHNIQUE : Utilisez _random.nextDouble() * 100.0 pour obtenir une valeur sur [0.0, 100.0[.
        // ==========================================
        double roll = _random.nextDouble() * 100.0;
        return roll < chancePercentage;
    }

    /// <summary>
    /// Computes the Manhattan distance between two grid positions.
    /// </summary>
    private static int GetManhattanDistance(GridPosition p1, GridPosition p2)
    {
        // ==========================================
        // TODO 3: DISTANCE DE MANHATTAN (GRID MATH)
        // CONTEXTE : Calcul de distance orthogonale rapide dans une grille sans mouvements diagonaux.
        // CONSIGNE : Calculez et retournez la distance de Manhattan entre p1 et p2.
        //            Formule : |x1 - x2| + |y1 - y2| (valeurs absolues).
        // ENTRÉE : GridPosition p1, GridPosition p2.
        // RETOUR : int représentant la distance Manhattan.
        // TECHNIQUE : Utilisez Math.abs(...) pour les valeurs absolues.
        // ==========================================
        return Math.abs(p1.GetX() - p2.GetX()) + Math.abs(p1.GetY() - p2.GetY());
    }

    /// <summary>
    /// Checks if a valid path exists from start to exit using BFS.
    /// </summary>
    private static boolean HasPathToExit(char[][] map, GridPosition start, GridPosition end)
    {
        // ==========================================
        // TODO 4: ALGORITHME BFS (NAVIGATION DE LABYRINTHE)
        // CONTEXTE : Vérifier si une unité IA peut atteindre le joueur, ou si le joueur peut sortir de la carte.
        // CONSIGNE :
        //   1. Initialisez un tableau de booléens de visite 'visited' de même taille que la carte.
        //   2. Initialisez une file (Queue) de GridPosition et ajoutez la position de départ.
        //   3. Marquez la position de départ comme visitée.
        //   4. Tant que la file n'est pas vide :
        //      a. Retirez la position courante de la file.
        //      b. Si c'est la position finale (end), retournez true.
        //      c. Examinez ses 4 voisins orthogonaux (Gauche, Droite, Haut, Bas).
        //      d. Si un voisin est dans les limites de la carte, non visité, et n'est pas un mur '#',
        //         marquez-le visité et ajoutez-le à la file.
        //   5. Si la file se vide sans atteindre la cible, retournez false.
        // ENTRÉE : char[][] map, GridPosition start, GridPosition end.
        // RETOUR : boolean (chemin trouvé ou non).
        // ==========================================
        int rows = map.length;
        int cols = map[0].length;
        boolean[][] visited = new boolean[rows][cols];

        Queue<GridPosition> queue = new LinkedList<>();
        queue.add(start);
        visited[start.GetY()][start.GetX()] = true;

        // Coordinate offsets for horizontal and vertical moves (Right, Left, Down, Up)
        int[] dx = {1, -1, 0, 0};
        int[] dy = {0, 0, 1, -1};

        while (!queue.isEmpty())
        {
            GridPosition curr = queue.poll();

            // Destination check
            if (curr.GetX() == end.GetX() && curr.GetY() == end.GetY())
            {
                return true;
            }

            // Inspect neighbors
            for (int i = 0; i < 4; i++)
            {
                int nx = curr.GetX() + dx[i];
                int ny = curr.GetY() + dy[i];

                // Boundary, visited and obstacle check
                if (ny >= 0 && ny < rows && nx >= 0 && nx < cols)
                {
                    if (!visited[ny][nx] && map[ny][nx] != '#')
                    {
                        visited[ny][nx] = true;
                        queue.add(new GridPosition(nx, ny));
                    }
                }
            }
        }

        return false;
    }
}
