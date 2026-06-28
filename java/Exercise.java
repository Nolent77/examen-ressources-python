import java.util.ArrayList;

/// <summary>
/// Data class representing a Hotel Room.
/// </summary>
class Room
{
    private String _id;
    private String _type;
    private double _price;
    private boolean _isBooked;

    /// <summary>
    /// Initializes a new instance of the Room class.
    /// </summary>
    public Room(String id, String type, double price)
    {
        _id = id;
        _type = type;
        _price = price;
        _isBooked = false;
    }

    /// <summary>
    /// Gets the unique identifier of the room.
    /// </summary>
    public String GetId() { return _id; }

    /// <summary>
    /// Gets the type of the room.
    /// </summary>
    public String GetType() { return _type; }

    /// <summary>
    /// Gets the price per night for the room.
    /// </summary>
    public double GetPrice() { return _price; }

    /// <summary>
    /// Sets a new price per night for the room.
    /// </summary>
    public void SetPrice(double price) { _price = price; }

    /// <summary>
    /// Gets a value indicating whether the room is booked.
    /// </summary>
    public boolean IsBooked() { return _isBooked; }

    /// <summary>
    /// Sets the booked status of the room.
    /// </summary>
    public void SetBooked(boolean booked) { _isBooked = booked; }
}

/// <summary>
/// Main exercise class. Fill in the TODOs to practice using ConsoleUI and InputHelper.
/// </summary>
public class Exercise
{
    private static double _hotelGold = 500.0;
    private static final ArrayList<Room> _rooms = new ArrayList<>();

    /// <summary>
    /// The entry point of the application.
    /// </summary>
    public static void main(String[] args)
    {
        // Initialization of rooms
        _rooms.add(new Room("1", "Chambre Simple", 45.0));
        _rooms.add(new Room("2", "Chambre Double", 75.0));
        _rooms.add(new Room("3", "Suite Royale", 150.0));
        _rooms.get(0).SetBooked(true); // Room 1 is booked by default

        boolean running = true;
        while (running)
        {
            // TODO 1: Effacer l'écran à l'aide de ConsoleUI
            ConsoleUI.Clear();

            // TODO 2: Afficher un en-tête de titre "Medieval Hotel Manager" en couleur
            ConsoleUI.DrawHeader("Medieval Hotel Manager", ConsoleUI.RED);

            // TODO 3: Créer et afficher un Panel (DrawPanel) contenant les statistiques de l'hôtel :
            // - L'or actuel (ex: "Or de l'hôtel : 500.0 GP")
            // - Le nombre de chambres occupées

            int bookedCount = (int) _rooms.stream()
                    .filter(Room::IsBooked)
                    .count();
            String[] stats = {
                    "Or de l'hôtel : " + ConsoleUI.YELLOW + _hotelGold + " GP" + ConsoleUI.RESET,
                    "Chambres occupées : " + ConsoleUI.RED + bookedCount + " / " + _rooms.size() + ConsoleUI.RESET
            };
            ConsoleUI.DrawPanel("Statistiques de l'Hôtel", stats, ConsoleUI.WHITE);
            
            // TODO 4: Afficher le tableau des chambres (DrawTable).
            // Définissez des en-têtes pertinents : ID, Type de Chambre, Prix la nuit, Statut.
            // Pensez à donner une largeur suffisante aux colonnes (ex: colWidths = { 4, 18, 10, 15 }) pour éviter tout décalage !
            // Note: Le statut peut être coloré (ex: Vert pour "Disponible", Rouge pour "Occupée").

            String[] header = { "ID", "Nom", "Prix", "Statut" };
            ArrayList<String[]> rows = new ArrayList<>();
            for (Room room : _rooms)
            {
                String c = room.IsBooked()
                        ? ConsoleUI.RED + "Occupée" + ConsoleUI.RESET
                        : ConsoleUI.GREEN + "Disponible" + ConsoleUI.RESET;
                // CORRECT: Pass a single array containing the 4 columns
                rows.add(new String[] {
                        String.valueOf(room.GetId()),
                        room.GetType(),
                        String.format("%.2f GP/nuit", room.GetPrice()),
                        c
                });
            }
            int[] colWidths = { 4, 18, 12, 15 };
            ConsoleUI.DrawTable(header, colWidths, rows);

            // TODO 5: Afficher le menu principal des actions (DrawMenu) :
            // 1. Louer une chambre (Book)
            // 2. Libérer une chambre (Free)
            // 3. Modifier le prix d'une chambre (Change Price)
            // 4. Quitter
            String[] options = {"Louer une chambre", "Libérer une chambre", "Modifier le prix d'une chambre", "Quitter"};
            ConsoleUI.DrawMenu("Bienvenue !", options, ConsoleUI.PURPLE);

            
            // TODO 6: Lire le choix de l'utilisateur entre 1 et 4 de façon sécurisée (InputHelper)
            int choice = InputHelper.ReadIntInRange("A vous (1-4) : ", 1, 4, "Veuillez entrer un chiffre entre 1 et 4.");

            switch (choice)
            {
                case 1:
                    BookRoom();
                    break;
                case 2:
                    FreeRoom();
                    break;
                case 3:
                    ChangePrice();
                    break;
                case 4:
                    running = false;
                    System.out.println("\nFermeture du gestionnaire d'hôtel.");
                    break;
            }
        }
    }

    /// <summary>
    /// Action: Book a room by its ID.
    /// </summary>
    private static void BookRoom()
    {
        System.out.println("\n--- LOUER UNE CHAMBRE ---");
        
        // Helper to collect all valid IDs
        String[] ids = new String[_rooms.size()];
        for (int i = 0; i < _rooms.size(); i++)
        {
            ids[i] = _rooms.get(i).GetId();
        }
        
        // TODO 7: Demander à l'utilisateur de saisir un ID valide parmi les chambres existantes.
        String roomId = InputHelper.ReadChoice("Laquelle ? : ", ids);

        Room room = GetRoomById(roomId);
        if (room != null)
        {
            if (room.IsBooked())
            {
                System.out.println(ConsoleUI.RED + "Désolé, cette chambre est déjà occupée !" + ConsoleUI.RESET);
            }
            else
            {
                room.SetBooked(true);
                _hotelGold += room.GetPrice(); // The hotel receives the room payment
                System.out.printf(ConsoleUI.GREEN + "Chambre %s louée avec succès ! +%.2f GP%n" + ConsoleUI.RESET, room.GetId(), room.GetPrice());
            }
        }

        InputHelper.PressEnterToContinue();
    }

    /// <summary>
    /// Action: Free a room by its ID.
    /// </summary>
    private static void FreeRoom()
    {
        System.out.println("\n--- LIBÉRER UNE CHAMBRE ---");

        String[] ids = new String[_rooms.size()];
        for (int i = 0; i < _rooms.size(); i++)
        {
            ids[i] = _rooms.get(i).GetId();
        }

        // TODO 8: Demander à l'utilisateur de saisir un ID de chambre (1, 2, 3) de façon sécurisée.
        String roomId = InputHelper.ReadChoice("Saisir ID de la chambre : ", ids);

        Room room = GetRoomById(roomId);
        if (room != null)
        {
            if (!room.IsBooked())
            {
                System.out.println(ConsoleUI.YELLOW + "Cette chambre est déjà vide." + ConsoleUI.RESET);
            }
            else
            {
                // TODO 9: Demander confirmation à l'utilisateur : "Confirmer la libération de la chambre ?"
                boolean confirm = InputHelper.ReadBoolean("Confirmer la libération de la chambre ?", "o", "n");
                
                if (confirm)
                {
                    room.SetBooked(false);
                    System.out.println(ConsoleUI.GREEN + "La chambre est désormais disponible." + ConsoleUI.RESET);
                }
            }
        }

        InputHelper.PressEnterToContinue();
    }

    /// <summary>
    /// Action: Change price of a room.
    /// </summary>
    private static void ChangePrice()
    {
        System.out.println("\n--- MODIFIER LE PRIX D'UNE CHAMBRE ---");

        String[] ids = new String[_rooms.size()];
        for (int i = 0; i < _rooms.size(); i++)
        {
            ids[i] = _rooms.get(i).GetId();
        }

        // TODO 10: Saisir l'ID de la chambre.
        String roomId = InputHelper.ReadChoice("Saisir ID de la chambre : ", ids);

        Room room = GetRoomById(roomId);
        if (room != null)
        {
            System.out.printf("Prix actuel de la chambre %s : %.2f GP%n", room.GetId(), room.GetPrice());
            
            // TODO 11: Demander le nouveau prix à l'aide de InputHelper.ReadDoubleInRange(...)
            double newPrice = InputHelper.ReadDoubleInRange("Entrer un nouveau prix : ", 10, 500, "Veuillez entrer un nombre décimal valide entre 10 et 500.");

            room.SetPrice(newPrice);
            System.out.println(ConsoleUI.GREEN + "Nouveau tarif appliqué !" + ConsoleUI.RESET);
        }

        InputHelper.PressEnterToContinue();
    }

    /// <summary>
    /// Helper to find a room by its ID.
    /// </summary>
    private static Room GetRoomById(String id)
    {
        for (Room r : _rooms)
        {
            if (r.GetId().equals(id))
            {
                return r;
            }
        }
        return null;
    }
}
