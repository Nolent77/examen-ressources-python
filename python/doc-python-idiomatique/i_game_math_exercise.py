import random
from collections import deque
from typing import List

from i_console_ui import ConsoleUI
from i_input_helper import InputHelper

class GridPosition:
    """Simple representation of a 2D Point on a grid."""
    
    def __init__(self, x: int, y: int):
        self._x = x
        self._y = y
        
    # COMMENTAIRE PÉDAGOGIQUE: Les propriétés remplacent l'encombrement visuel des getters
    @property
    def x(self) -> int:
        return self._x
        
    @property
    def y(self) -> int:
        return self._y

    # COMMENTAIRE PÉDAGOGIQUE: Implémentation des méthodes magiques
    def __str__(self) -> str:
        return f"({self.x}, {self.y})"

    def __repr__(self) -> str:
        return f"GridPosition(x={self.x!r}, y={self.y!r})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, GridPosition):
            return NotImplemented
        return self.x == other.x and self.y == other.y

    def __hash__(self) -> int:
        return hash((self.x, self.y))


class GameMathExercise:
    """Algorithmic practice focused on game math, combat formulas, RNG mechanics, and grid navigation."""
    
    def __init__(self):
        self.map: List[List[str]] = [
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#'],
            ['#', 'P', '.', '.', '.', '.', '#', '.', 'E', '#'],
            ['#', '.', '#', '.', '#', '#', '.', '#', '.', '#'],
            ['#', '.', '.', '.', '#', '.', '.', '.', '.', '#'],
            ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#']
        ]

    def calculate_combat_damage(self, raw_damage: float, enemy_armor: float, is_crit: bool) -> float:
        if enemy_armor <= -100.0:
            enemy_armor = -99.9
        damage_reduced = raw_damage * (100.0 / (100.0 + enemy_armor))
        # COMMENTAIRE PÉDAGOGIQUE: Utilisation des opérateurs d'affectation augmentée
        if is_crit:
            damage_reduced *= 2.0
        return damage_reduced

    def roll_probability_check(self, chance_percentage: float) -> bool:
        return (random.random() * 100.0) < chance_percentage

    def get_manhattan_distance(self, p1: GridPosition, p2: GridPosition) -> int:
        return abs(p1.x - p2.x) + abs(p1.y - p2.y)

    def has_path_to_exit(self, grid: List[List[str]], start: GridPosition, end: GridPosition) -> bool:
        rows = len(grid)
        cols = len(grid[0]) if rows > 0 else 0
        
        # COMMENTAIRE PÉDAGOGIQUE: Initialisation d'une matrice 2D via compréhensions imbriquées.
        # C'est la méthode la plus rapide et la plus sûre (évite les duplications de références mémoires avec [[False]*cols]*rows).
        visited = [[False for _ in range(cols)] for _ in range(rows)]
        
        queue = deque([start])
        visited[start.y][start.x] = True
        
        # COMMENTAIRE PÉDAGOGIQUE: Utilisation d'un tuple de tuples pour itérer proprement sur les directions
        directions = ((1, 0), (-1, 0), (0, 1), (0, -1))
        
        while queue:
            curr = queue.popleft()
            
            # Utilisation de l'opérateur d'égalité rendu possible par la méthode magique __eq__
            if curr == end:
                return True
                
            for dx, dy in directions:
                nx, ny = curr.x + dx, curr.y + dy
                
                # Vérification des limites de manière idiomatique (0 <= ny < rows)
                if 0 <= ny < rows and 0 <= nx < cols:
                    if not visited[ny][nx] and grid[ny][nx] != '#':
                        visited[ny][nx] = True
                        queue.append(GridPosition(nx, ny))
                        
        return False

    def main(self):
        ConsoleUI.clear()
        ConsoleUI.draw_header("Game Math & Navigation", ConsoleUI.CYAN)

        print("\n--- 1: CALCUL DE DEGATS DE COMBAT (Armure & Coups Critiques) ---")
        final_damage = self.calculate_combat_damage(50.0, 30.0, True)
        print(f"Attaque critique de 50.0 degats bruts contre 30.0 armure : {final_damage:.2f} degats effectifs.")

        print("\n--- 2: PROBABILITE D'EFFET DE STATUT (Jet de Des 35%) ---")
        attempts = 5
        freeze_chance = 35.0
        for i in range(1, attempts + 1):
            trigger = self.roll_probability_check(freeze_chance)
            result = f"{ConsoleUI.BLUE}CONGELÉ !{ConsoleUI.RESET}" if trigger else f"{ConsoleUI.YELLOW}Rate{ConsoleUI.RESET}"
            print(f"Tentative {i} (Chances: {freeze_chance:.0f}%) -> Statut: {result}")

        print("\n--- 3: DEPISTAGE SENTINELLE (Distance Manhattan) ---")
        player_pos = GridPosition(1, 1)
        tower_pos = GridPosition(4, 2)
        detection_range = 4
        
        distance = self.get_manhattan_distance(player_pos, tower_pos)
        detected = distance <= detection_range
        detection_status = f"{ConsoleUI.RED}ALERTE ! Joueur repere !{ConsoleUI.RESET}" if detected else f"{ConsoleUI.GREEN}RAS. Furtif.{ConsoleUI.RESET}"
            
        print(f"Joueur à {player_pos} | Tour de Garde à {tower_pos} | Portee de vision: {detection_range}")
        print(f"Distance de Manhattan: {distance} -> Statut: {detection_status}")

        print("\n--- 4: ALGORITHME D'EVASION LABYRINTHE (BFS Pathfinding) ---")
        exit_pos = GridPosition(8, 1)
        can_escape = self.has_path_to_exit(self.map, player_pos, exit_pos)
        if can_escape:
            print(f"{ConsoleUI.GREEN}SUCCÈS : Un chemin libre existe vers la sortie E {exit_pos} !{ConsoleUI.RESET}")
        else:
            print(f"{ConsoleUI.RED}ÉCHEC : Aucun chemin possible (bloqué par des murs) !{ConsoleUI.RESET}")

        InputHelper.press_enter_to_continue()

if __name__ == "__main__":
    app = GameMathExercise()
    app.main()
