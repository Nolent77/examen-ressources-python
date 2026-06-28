import random
from collections import deque
from console_ui import ConsoleUI
from input_helper import InputHelper

class GridPosition:
    """Simple representation of a 2D Point on a grid."""
    
    def __init__(self, x: int, y: int):
        self._x = x
        self._y = y
        
    def get_x(self) -> int:
        return self._x
        
    def get_y(self) -> int:
        return self._y


class GameMathExercise:
    """Algorithmic practice focused on game math, combat formulas, RNG mechanics, and grid navigation."""
    
    _map = [
        ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#'],
        ['#', 'P', '.', '.', '.', '.', '#', '.', 'E', '#'],
        ['#', '.', '#', '.', '#', '#', '.', '#', '.', '#'],
        ['#', '.', '.', '.', '#', '.', '.', '.', '.', '#'],
        ['#', '#', '#', '#', '#', '#', '#', '#', '#', '#']
    ]

    @staticmethod
    def _calculate_combat_damage(raw_damage: float, enemy_armor: float, is_crit: bool) -> float:
        if enemy_armor <= -100.0:
            enemy_armor = -99.9
        damage_reduced = raw_damage * (100.0 / (100.0 + enemy_armor))
        if is_crit:
            damage_reduced *= 2.0
        return damage_reduced

    @staticmethod
    def _roll_probability_check(chance_percentage: float) -> bool:
        roll = random.random() * 100.0
        return roll < chance_percentage

    @staticmethod
    def _get_manhattan_distance(p1: GridPosition, p2: GridPosition) -> int:
        return abs(p1.get_x() - p2.get_x()) + abs(p1.get_y() - p2.get_y())

    @staticmethod
    def _has_path_to_exit(grid: list[list[str]], start: GridPosition, end: GridPosition) -> bool:
        rows = len(grid)
        cols = len(grid[0]) if rows > 0 else 0
        visited = []
        for r in range(rows):
            row_list = []
            for c in range(cols):
                row_list.append(False)
            visited.append(row_list)
        
        queue = deque()
        queue.append(start)
        visited[start.get_y()][start.get_x()] = True
        
        dx = [1, -1, 0, 0]
        dy = [0, 0, 1, -1]
        
        while queue:
            curr = queue.popleft()
            
            if curr.get_x() == end.get_x() and curr.get_y() == end.get_y():
                return True
                
            for i in range(4):
                nx = curr.get_x() + dx[i]
                ny = curr.get_y() + dy[i]
                
                if 0 <= ny < rows and 0 <= nx < cols:
                    if not visited[ny][nx] and grid[ny][nx] != '#':
                        visited[ny][nx] = True
                        queue.append(GridPosition(nx, ny))
                        
        return False

    @classmethod
    def main(cls):
        ConsoleUI.clear()
        ConsoleUI.draw_header("Game Math & Navigation", ConsoleUI.CYAN)

        print("\n--- 1: CALCUL DE DEGATS DE COMBAT (Armure & Coups Critiques) ---")
        final_damage = cls._calculate_combat_damage(50.0, 30.0, True)
        print(f"Attaque critique de 50.0 degats bruts contre 30.0 armure : {final_damage:.2f} degats effectifs.")

        print("\n--- 2: PROBABILITE D'EFFET DE STATUT (Jet de Des 35%) ---")
        attempts = 5
        freeze_chance = 35.0
        for i in range(1, attempts + 1):
            trigger = cls._roll_probability_check(freeze_chance)
            result = f"{ConsoleUI.BLUE}CONGELÉ !{ConsoleUI.RESET}" if trigger else f"{ConsoleUI.YELLOW}Rate{ConsoleUI.RESET}"
            print(f"Tentative {i} (Chances: {freeze_chance:.0f}%) -> Statut: {result}")

        print("\n--- 3: DEPISTAGE SENTINELLE (Distance Manhattan) ---")
        player_pos = GridPosition(1, 1)
        tower_pos = GridPosition(4, 2)
        detection_range = 4
        
        distance = cls._get_manhattan_distance(player_pos, tower_pos)
        detected = distance <= detection_range
        detection_status = f"{ConsoleUI.RED}ALERTE ! Joueur repere !{ConsoleUI.RESET}" if detected else f"{ConsoleUI.GREEN}RAS. Furtif.{ConsoleUI.RESET}"
            
        print(f"Joueur à (1,1) | Tour de Garde à (4,2) | Portee de vision: {detection_range}")
        print(f"Distance de Manhattan: {distance} -> Statut: {detection_status}")

        print("\n--- 4: ALGORITHME D'EVASION LABYRINTHE (BFS Pathfinding) ---")
        exit_pos = GridPosition(8, 1)
        can_escape = cls._has_path_to_exit(cls._map, player_pos, exit_pos)
        if can_escape:
            print(f"{ConsoleUI.GREEN}SUCCÈS : Un chemin libre existe vers la sortie E (8,1) !{ConsoleUI.RESET}")
        else:
            print(f"{ConsoleUI.RED}ÉCHEC : Aucun chemin possible (bloqué par des murs) !{ConsoleUI.RESET}")

        InputHelper.press_enter_to_continue()

if __name__ == "__main__":
    GameMathExercise.main()
