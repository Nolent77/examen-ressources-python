from typing import TypeVar, List

T = TypeVar('T')

class InputHelper:
    """Helper class to handle terminal inputs robustly."""
    
    @staticmethod
    def read_string(prompt: str, error_msg: str = "Saisie invalide. La valeur ne peut pas être vide.") -> str:
        """Prompts the user and reads a non-empty string."""
        # COMMENTAIRE PÉDAGOGIQUE: L'utilisation de 'while True' est idiomatique en Python 
        # pour gérer des boucles de saisie infinies jusqu'à obtention d'une valeur valide.
        while True:
            # L'opérateur walrus (:=) pourrait être utilisé ici en Python 3.8+, 
            # mais pour plus de lisibilité, on garde la forme standard.
            val = input(prompt).strip() 
            if val: # Idiome Python : une chaîne vide est fausse (falsy)
                return val
            print(f"\033[0;31m{error_msg}\033[0m")

    @staticmethod
    def read_int(prompt: str, error_msg: str) -> int:
        """Reads a valid integer from the console, looping until successful."""
        while True:
            try:
                # COMMENTAIRE PÉDAGOGIQUE: Le principe "EAFP" (Easier to Ask for Forgiveness than Permission)
                # est au cœur de Python. Plutôt que de vérifier si c'est un int (comme on ferait avec un scanner),
                # on essaie de le convertir, et on gère l'erreur (ValueError).
                return int(input(prompt).strip())
            except ValueError:
                print(f"\033[0;31m{error_msg}\033[0m")

    @staticmethod
    def read_int_in_range(prompt: str, min_val: int, max_val: int, error_msg: str) -> int:
        """Reads a valid integer within a specific range [min, max] (inclusive)."""
        while True:
            val = InputHelper.read_int(prompt, error_msg)
            # COMMENTAIRE PÉDAGOGIQUE: Chaînage d'opérateurs de comparaison, très élégant en Python
            if min_val <= val <= max_val:
                return val
            print(f"\033[0;31mLa valeur doit être comprise entre {min_val} et {max_val}.\033[0m")

    @staticmethod
    def read_double(prompt: str, error_msg: str) -> float:
        """Reads a valid double (float) from the console, looping until successful."""
        while True:
            try:
                return float(input(prompt).strip())
            except ValueError:
                print(f"\033[0;31m{error_msg}\033[0m")

    @staticmethod
    def read_double_in_range(prompt: str, min_val: float, max_val: float, error_msg: str) -> float:
        """Reads a valid double within a specific range [min, max] (inclusive)."""
        while True:
            val = InputHelper.read_double(prompt, error_msg)
            if min_val <= val <= max_val:
                return val
            print(f"\033[0;31mLa valeur doit être comprise entre {min_val:.2f} et {max_val:.2f}.\033[0m")

    @staticmethod
    def read_boolean(prompt: str, yes_char: str, no_char: str) -> bool:
        """Reads a yes/no confirmation prompt, returning true for yes, false for no."""
        y = yes_char.strip().lower()
        n = no_char.strip().lower()
        
        while True:
            val = input(f"{prompt} ({yes_char}/{no_char}) : ").strip().lower()
            if val == y:
                return True
            if val == n:
                return False
            print(f"\033[0;31mRéponse invalide. Veuillez saisir '{yes_char}' ou '{no_char}'.\033[0m")

    @staticmethod
    def read_choice(prompt: str, allowed_choices: List[str]) -> str:
        """Reads a choice string and validates it matches one of the specified allowed values."""
        if not allowed_choices:
            raise ValueError("La liste allowed_choices ne peut pas être vide.")
        # COMMENTAIRE PÉDAGOGIQUE: Création d'un set ou d'une liste de minuscules par compréhension
        # pour un accès plus rapide ou plus idiomatique
        allowed_lower = {choice.lower(): choice for choice in allowed_choices}
        
        while True:
            val = InputHelper.read_string(prompt).lower()
            if val in allowed_lower:
                return allowed_lower[val]
            
            choices_str = ", ".join(allowed_choices)
            print(f"\033[0;31mChoix invalide. Options valides: [{choices_str}]\033[0m")

    @staticmethod
    def press_enter_to_continue():
        """Prompts the user to press Enter to continue."""
        input("\nAppuyez sur Entrée pour continuer...")
