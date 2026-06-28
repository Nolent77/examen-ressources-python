from i_console_ui import ConsoleUI
from i_input_helper import InputHelper

class Room:
    """Data class representing a Hotel Room."""
    
    # COMMENTAIRE PÉDAGOGIQUE: En Python, on n'utilise généralement pas de getters/setters manuels 
    # sauf si nécessaire. On utilise le décorateur @property pour exposer proprement les variables internes.
    def __init__(self, room_id: str, room_type: str, price: float):
        self._id = room_id
        self._type = room_type
        self._price = price
        self._is_booked = False
        
    @property
    def id(self) -> str:
        return self._id
        
    @property
    def type(self) -> str:
        return self._type
        
    @property
    def price(self) -> float:
        return self._price
        
    @price.setter
    def price(self, new_price: float):
        self._price = new_price
        
    @property
    def is_booked(self) -> bool:
        return self._is_booked
        
    @is_booked.setter
    def is_booked(self, status: bool):
        self._is_booked = status

    # COMMENTAIRE PÉDAGOGIQUE: Les méthodes magiques permettent à l'objet de s'intégrer 
    # nativement avec les fonctions standard de Python (print, set, ==)
    def __str__(self) -> str:
        status = "Occupée" if self.is_booked else "Disponible"
        return f"[{self.id}] {self.type} - {self.price:.2f} GP ({status})"

    def __repr__(self) -> str:
        return f"Room(id={self.id!r}, type={self.type!r}, price={self.price!r}, is_booked={self.is_booked!r})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Room):
            return NotImplemented
        return self.id == other.id

    def __hash__(self) -> int:
        return hash(self.id)


class Exercise:
    """Main exercise class. Practice using ConsoleUI and InputHelper."""
    
    # COMMENTAIRE PÉDAGOGIQUE: Remplacement de l'architecture "Full Static" à la Java
    # par une classe instanciée pour éviter l'état global et respecter l'approche orientée objet Python.
    def __init__(self):
        self.hotel_gold = 500.0
        self.rooms: list[Room] = []

    def _get_room_by_id(self, room_id: str) -> Room | None:
        """Helper to find a room by its ID."""
        # COMMENTAIRE PÉDAGOGIQUE: next() avec un itérateur est la façon la plus performante 
        # et idiomatique de trouver le premier élément correspondant à une conditions
        return next((room for room in self.rooms if room.id == room_id), None)

    def _book_room(self):
        """Action: Book a room by its ID."""
        print("\n--- LOUER UNE CHAMBRE ---")
        
        # COMMENTAIRE PÉDAGOGIQUE: Compréhension de liste, beaucoup plus rapide et lisible qu'une boucle for
        ids = [room.id for room in self.rooms]
        room_id = InputHelper.read_choice("Laquelle ? : ", ids)
        
        room = self._get_room_by_id(room_id)
        if room:
            if room.is_booked:
                print(f"{ConsoleUI.RED}Désolé, cette chambre est déjà occupée !{ConsoleUI.RESET}")
            else:
                room.is_booked = True
                self.hotel_gold += room.price
                print(f"{ConsoleUI.GREEN}Chambre {room.id} louée avec succès ! +{room.price:.2f} GP{ConsoleUI.RESET}")
                
        InputHelper.press_enter_to_continue()

    def _free_room(self):
        """Action: Free a room by its ID."""
        print("\n--- LIBÉRER UNE CHAMBRE ---")
        
        ids = [room.id for room in self.rooms]
        room_id = InputHelper.read_choice("Saisir ID de la chambre : ", ids)
        
        room = self._get_room_by_id(room_id)
        if room:
            if not room.is_booked:
                print(f"{ConsoleUI.YELLOW}Cette chambre est déjà vide.{ConsoleUI.RESET}")
            else:
                confirm = InputHelper.read_boolean("Confirmer la libération de la chambre ?", "o", "n")
                if confirm:
                    room.is_booked = False
                    print(f"{ConsoleUI.GREEN}La chambre est désormais disponible.{ConsoleUI.RESET}")
                    
        InputHelper.press_enter_to_continue()

    def _change_price(self):
        """Action: Change price of a room."""
        print("\n--- MODIFIER LE PRIX D'UNE CHAMBRE ---")
        
        ids = [room.id for room in self.rooms]
        room_id = InputHelper.read_choice("Saisir ID de la chambre : ", ids)
        
        room = self._get_room_by_id(room_id)
        if room:
            print(f"Prix actuel de la chambre {room.id} : {room.price:.2f} GP")
            
            new_price = InputHelper.read_double_in_range(
                "Entrer un nouveau prix : ", 
                10.0, 500.0, 
                "Veuillez entrer un nombre décimal valide entre 10 et 500."
            )
            
            room.price = new_price
            print(f"{ConsoleUI.GREEN}Nouveau tarif appliqué !{ConsoleUI.RESET}")
            
        InputHelper.press_enter_to_continue()

    def main(self):
        """The entry point of the application."""
        self.rooms.extend([
            Room("1", "Chambre Simple", 45.0),
            Room("2", "Chambre Double", 75.0),
            Room("3", "Suite Royale", 150.0)
        ])
        self.rooms[0].is_booked = True  # La première chambre est occupée par défaut

        running = True
        while running:
            ConsoleUI.clear() # Efface l'écran de la console
            ConsoleUI.draw_header("Medieval Hotel Manager", ConsoleUI.RED)
            
            # COMMENTAIRE PÉDAGOGIQUE: Expression génératrice combinée à sum()
            # C'est extrêmement idiomatique pour compter selon une condition.
            booked_count = sum(1 for room in self.rooms if room.is_booked)
            stats = [
                f"Or de l'hôtel : {ConsoleUI.YELLOW}{self.hotel_gold} GP{ConsoleUI.RESET}",
                f"Chambres occupées : {ConsoleUI.RED}{booked_count} / {len(self.rooms)}{ConsoleUI.RESET}"
            ]
            ConsoleUI.draw_panel("Statistiques de l'Hôtel", stats, ConsoleUI.WHITE)
            
            header = ["ID", "Nom", "Prix", "Statut"]
            
            # COMMENTAIRE PÉDAGOGIQUE: List comprehension pour construire les lignes de la table
            rows = [
                [
                    room.id,
                    room.type,
                    f"{room.price:.2f} GP/nuit",
                    f"{ConsoleUI.RED}Occupée{ConsoleUI.RESET}" if room.is_booked else f"{ConsoleUI.GREEN}Disponible{ConsoleUI.RESET}"
                ]
                for room in self.rooms
            ]
                
            col_widths = [4, 18, 12, 15]
            ConsoleUI.draw_table(header, col_widths, rows)
            
            options = ["Louer une chambre", "Libérer une chambre", "Modifier le prix d'une chambre", "Quitter"]
            ConsoleUI.draw_menu("Bienvenue !", options, ConsoleUI.PURPLE)
            
            choice = InputHelper.read_int_in_range("A vous (1-4) : ", 1, 4, "Veuillez entrer un chiffre entre 1 et 4.")
            
            # COMMENTAIRE PÉDAGOGIQUE: match/case (introduit en Python 3.10) remplace avantageusement le if/elif
            match choice:
                case 1:
                    self._book_room()
                case 2:
                    self._free_room()
                case 3:
                    self._change_price()
                case 4:
                    running = False
                    print("\nFermeture du gestionnaire d'hôtel.")

if __name__ == "__main__":
    app = Exercise()
    app.main()
