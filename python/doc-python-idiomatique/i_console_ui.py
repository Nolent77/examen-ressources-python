import re

class ConsoleUI:
    """Helper class to handle console UI formatting, borders, coloring, tables, and progress bars."""
    
    # ANSI Foreground Colors
    RESET = "\033[0m"
    BOLD = "\033[1m"
    UNDERLINE = "\033[4m"
    
    BLACK = "\033[0;31m"
    RED = "\033[0;31m"
    GREEN = "\033[0;32m"
    YELLOW = "\033[0;33m"
    BLUE = "\033[0;34m"
    PURPLE = "\033[0;35m"
    CYAN = "\033[0;36m"
    WHITE = "\033[0;37m"
    
    # ANSI Background Colors
    BG_RED = "\033[41m"
    BG_GREEN = "\033[42m"
    BG_YELLOW = "\033[43m"
    BG_BLUE = "\033[44m"
    
    # Double borders characters
    _DB_TL = '╔'
    _DB_TR = '╗'
    _DB_BL = '╚'
    _DB_BR = '╝'
    _DB_H = '═'
    _DB_V = '║'
    
    # Single borders characters
    _SB_TL = '┌'
    _SB_TR = '┐'
    _SB_BL = '└'
    _SB_BR = '┘'
    _SB_H = '─'
    _SB_V = '│'

    @staticmethod
    def clear():
        """Clears the terminal screen and resets cursor position to top-left."""
        print("\033[H\033[2J", end='', flush=True)

    @staticmethod
    def draw_header(title: str, color: str):
        """Draws a centered header surrounded by a double-line border."""
        width = 50
        title_len = len(title)
        padding = (width - title_len - 2) // 2

        lines = [color]

        # Top Border
        lines.append(ConsoleUI._DB_TL + ConsoleUI._DB_H * (width - 2) + ConsoleUI._DB_TR + "\n")

        # Title Line
        lines.append(ConsoleUI._DB_V + ' ' * padding + ConsoleUI.BOLD + title.upper() + ConsoleUI.RESET + color)
        
        # Correct odd spaces
        current_len = 1 + padding + title_len + padding
        spaces_to_add = (width - 1) - current_len
        lines.append(' ' * spaces_to_add)
        lines.append(ConsoleUI._DB_V + "\n")

        # Bottom Border
        lines.append(ConsoleUI._DB_BL + ConsoleUI._DB_H * (width - 2) + ConsoleUI._DB_BR + ConsoleUI.RESET + "\n")

        print("".join(lines), end='')

    @staticmethod
    def draw_panel(title: str, lines_list: list[str], color: str):
        """Draws a panel (box card) enclosing several lines of details."""
        width = 50
        lines = [color]

        # Header boundary
        header_text = f"{ConsoleUI._SB_TL} {ConsoleUI.BOLD}{title}{ConsoleUI.RESET}{color} "
        header_border_len = width - 4 - len(title)
        lines.append(header_text + ConsoleUI._SB_H * header_border_len + ConsoleUI._SB_TR + "\n")

        # Body Content
        # COMMENTAIRE PÉDAGOGIQUE: Utilisation idiomatique de compréhensions ou de boucles simples
        for line in lines_list:
            raw_line = ConsoleUI._strip_ansi(line)
            spacing = width - 3 - len(raw_line)
            lines.append(f"{ConsoleUI._SB_V} {line}{' ' * spacing}{ConsoleUI._SB_V}\n")

        # Footer Border
        lines.append(ConsoleUI._SB_BL + ConsoleUI._SB_H * (width - 2) + ConsoleUI._SB_BR + ConsoleUI.RESET + "\n")

        print("".join(lines), end='')

    @staticmethod
    def draw_menu(title: str, options: list[str], color: str):
        """Draws a visually styled menu list."""
        # COMMENTAIRE PÉDAGOGIQUE: Utilisation de compréhensions de listes avec enumerate() 
        # pour associer directement l'index à l'élément (index 1-based)
        menu_lines = [
            f"{ConsoleUI.CYAN}{ConsoleUI.BOLD}{i}{ConsoleUI.RESET}. {option}"
            for i, option in enumerate(options, start=1)
        ]
        ConsoleUI.draw_panel(title, menu_lines, color)

    @staticmethod
    def draw_progress_bar(label: str, current: int, max_val: int, width: int, color: str):
        """Renders a horizontal progress bar (e.g. Health, Mana, Loading progress)."""
        if max_val <= 0:
            max_val = 1
        ratio = max(0.0, min(1.0, current / max_val))
        filled_width = int(ratio * width)
        empty_width = width - filled_width

        lines = [
            f"{ConsoleUI.BOLD}{label} [{ConsoleUI.RESET}",
            color,
            '█' * filled_width,
            ConsoleUI.RESET,
            '░' * empty_width,
            f"] {ConsoleUI.BOLD}{int(ratio * 100)}%{ConsoleUI.RESET}\n"
        ]

        print("".join(lines), end='')

    @staticmethod
    def draw_table(headers: list[str], col_widths: list[int], rows: list[list[str]]):
        """Renders a beautifully formatted grid table."""
        lines = []

        # Helper pour construire une ligne avec séparateurs
        def draw_separator(left: str, mid: str, right: str):
            # COMMENTAIRE PÉDAGOGIQUE: Utilisation de str.join() avec des compréhensions de listes 
            # pour générer rapidement les éléments répétés.
            parts = [ConsoleUI._SB_H * (w + 2) for w in col_widths]
            lines.append(left + mid.join(parts) + right + "\n")

        # 1. Draw top border
        draw_separator(ConsoleUI._SB_TL, '┬', ConsoleUI._SB_TR)

        # 2. Draw headers
        lines.append(ConsoleUI._SB_V)
        # COMMENTAIRE PÉDAGOGIQUE: Utilisation de zip() pour itérer sur deux listes en parallèle (headers et largeurs).
        for header, width in zip(headers, col_widths):
            lines.append(f" {ConsoleUI.BOLD}{ConsoleUI.CYAN}{header:<{width}}{ConsoleUI.RESET} {ConsoleUI._SB_V}")
        lines.append("\n")

        # 3. Draw separator border
        draw_separator(ConsoleUI._SB_V, '┼', ConsoleUI._SB_V)

        # 4. Draw rows
        for row in rows:
            lines.append(ConsoleUI._SB_V)
            # zip_longest n'est pas utilisé pour rester dans la simplicité, on utilise enumerate si on risque de dépasser la taille
            for i, width in enumerate(col_widths):
                val = str(row[i]) if i < len(row) else ""
                raw_val = ConsoleUI._strip_ansi(val)
                spaces_count = width - len(raw_val)
                lines.append(f" {val}{' ' * spaces_count} {ConsoleUI._SB_V}")
            lines.append("\n")

        # 5. Draw bottom border
        draw_separator(ConsoleUI._SB_BL, '┴', ConsoleUI._SB_BR)

        print("".join(lines), end='')

    @staticmethod
    def _strip_ansi(text: str) -> str:
        """Helper to remove ANSI color codes when calculating actual string print length in console."""
        return re.sub(r'\033\[[0-9;]*[mK]', '', text) if text else ""
