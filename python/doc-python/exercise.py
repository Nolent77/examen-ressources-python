from console_ui import ConsoleUI
from input_helper import InputHelper

class Room:
    """Data class representing a Hotel Room."""
    
    def __init__(self, id: str, room_type: str, price: float):
        self._id = id
        self._type = room_type
        self._price = price
        self._is_booked = False
        
    def get_id(self) -> str:
        return self._id
        
    def get_type(self) -> str:
        return self._type
        
    def get_price(self) -> float:
        return self._price
        
    def set_price(self, price: float):
        self._price = price
        
    def is_booked(self) -> bool:
        return self._is_booked
        
    def set_booked(self, booked: bool):
        self._is_booked = booked

class Exercise:
    """Main exercise class. Practice using ConsoleUI and InputHelper."""
    
    _hotel_gold = 500.0
    _rooms = []

    @classmethod
    def _get_room_by_id(cls, room_id: str) -> Room:
        """Helper to find a room by its ID."""
        for room in cls._rooms:
            if room.get_id() == room_id:
                return room
        return None

    @classmethod
    def _book_room(cls):
        """Action: Book a room by its ID."""
        print("\n--- LOUER UNE CHAMBRE ---")
        
        ids = []
        for room in cls._rooms:
            ids.append(room.get_id())
        room_id = InputHelper.read_choice("Laquelle ? : ", ids)
        
        room = cls._get_room_by_id(room_id)
        if room:
            if room.is_booked():
                print(f"{ConsoleUI.RED}Désolé, cette chambre est déjà occupée !{ConsoleUI.RESET}")
            else:
                room.set_booked(True)
                cls._hotel_gold += room.get_price()
                print(f"{ConsoleUI.GREEN}Chambre {room.get_id()} louée avec succès ! +{room.get_price():.2f} GP{ConsoleUI.RESET}")
                
        InputHelper.press_enter_to_continue()

    @classmethod
    def _free_room(cls):
        """Action: Free a room by its ID."""
        print("\n--- LIBÉRER UNE CHAMBRE ---")
        
        ids = []
        for room in cls._rooms:
            ids.append(room.get_id())
        room_id = InputHelper.read_choice("Saisir ID de la chambre : ", ids)
        
        room = cls._get_room_by_id(room_id)
        if room:
            if not room.is_booked():
                print(f"{ConsoleUI.YELLOW}Cette chambre est déjà vide.{ConsoleUI.RESET}")
            else:
                confirm = InputHelper.read_boolean("Confirmer la libération de la chambre ?", "o", "n")
                if confirm:
                    room.set_booked(False)
                    print(f"{ConsoleUI.GREEN}La chambre est désormais disponible.{ConsoleUI.RESET}")
                    
        InputHelper.press_enter_to_continue()

    @classmethod
    def _change_price(cls):
        """Action: Change price of a room."""
        print("\n--- MODIFIER LE PRIX D'UNE CHAMBRE ---")
        
        ids = []
        for room in cls._rooms:
            ids.append(room.get_id())
        room_id = InputHelper.read_choice("Saisir ID de la chambre : ", ids)
        
        room = cls._get_room_by_id(room_id)
        if room:
            print(f"Prix actuel de la chambre {room.get_id()} : {room.get_price():.2f} GP")
            
            new_price = InputHelper.read_double_in_range(
                "Entrer un nouveau prix : ", 
                10.0, 500.0, 
                "Veuillez entrer un nombre décimal valide entre 10 et 500."
            )
            
            room.set_price(new_price)
            print(f"{ConsoleUI.GREEN}Nouveau tarif appliqué !{ConsoleUI.RESET}")
            
        InputHelper.press_enter_to_continue()

    @classmethod
    def main(cls):
        """The entry point of the application."""
        cls._rooms.append(Room("1", "Chambre Simple", 45.0))
        cls._rooms.append(Room("2", "Chambre Double", 75.0))
        cls._rooms.append(Room("3", "Suite Royale", 150.0))
        cls._rooms[0].set_booked(True)

        running = True
        while running:
            ConsoleUI.clear()
            ConsoleUI.draw_header("Medieval Hotel Manager", ConsoleUI.RED)
            
            booked_count = 0
            for room in cls._rooms:
                if room.is_booked():
                    booked_count += 1
            stats = [
                f"Or de l'hôtel : {ConsoleUI.YELLOW}{cls._hotel_gold} GP{ConsoleUI.RESET}",
                f"Chambres occupées : {ConsoleUI.RED}{booked_count} / {len(cls._rooms)}{ConsoleUI.RESET}"
            ]
            ConsoleUI.draw_panel("Statistiques de l'Hôtel", stats, ConsoleUI.WHITE)
            
            header = ["ID", "Nom", "Prix", "Statut"]
            rows = []
            for room in cls._rooms:
                status_color = ConsoleUI.RED + "Occupée" + ConsoleUI.RESET if room.is_booked() else ConsoleUI.GREEN + "Disponible" + ConsoleUI.RESET
                rows.append([
                    room.get_id(),
                    room.get_type(),
                    f"{room.get_price():.2f} GP/nuit",
                    status_color
                ])
                
            col_widths = [4, 18, 12, 15]
            ConsoleUI.draw_table(header, col_widths, rows)
            
            options = ["Louer une chambre", "Libérer une chambre", "Modifier le prix d'une chambre", "Quitter"]
            ConsoleUI.draw_menu("Bienvenue !", options, ConsoleUI.PURPLE)
            
            choice = InputHelper.read_int_in_range("A vous (1-4) : ", 1, 4, "Veuillez entrer un chiffre entre 1 et 4.")
            
            if choice == 1:
                cls._book_room()
            elif choice == 2:
                cls._free_room()
            elif choice == 3:
                cls._change_price()
            elif choice == 4:
                running = False
                print("\nFermeture du gestionnaire d'hôtel.")

if __name__ == "__main__":
    Exercise.main()
