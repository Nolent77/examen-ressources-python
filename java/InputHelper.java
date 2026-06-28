import java.util.Scanner;

/// <summary>
/// Helper class to handle terminal inputs robustly. 
/// Reads everything as a string to avoid Scanner buffer glitches.
/// </summary>
public class InputHelper
{
    private static final Scanner _scanner = new Scanner(System.in);

    /// <summary>
    /// Prompts the user and reads a non-empty string.
    /// </summary>
    public static String ReadString(String prompt)
    {
        return ReadString(prompt, "Saisie invalide. La valeur ne peut pas être vide.");
    }

    /// <summary>
    /// Prompts the user and reads a non-empty string with a custom error message.
    /// </summary>
    public static String ReadString(String prompt, String errorMsg)
    {
        while (true)
        {
            System.out.print(prompt);
            String input = _scanner.nextLine();
            if (input != null && !input.trim().isEmpty())
            {
                return input.trim();
            }
            System.out.println("\033[0;31m" + errorMsg + "\033[0m");
        }
    }


    /// <summary>
    /// Reads a valid integer from the console, looping until successful.
    /// </summary>
    public static int ReadInt(String prompt, String errorMsg)
    {
        while (true)
        {
            System.out.print(prompt);
            String input = _scanner.nextLine().trim();
            try
            {
                return Integer.parseInt(input);
            }
            catch (NumberFormatException e)
            {
                System.out.println("\033[0;31m" + errorMsg + "\033[0m");
            }
        }
    }

    /// <summary>
    /// Reads a valid integer within a specific range [min, max] (inclusive).
    /// </summary>
    public static int ReadIntInRange(String prompt, int min, int max, String errorMsg)
    {
        while (true)
        {
            int val = ReadInt(prompt, errorMsg);
            if (val >= min && val <= max)
            {
                return val;
            }
            System.out.printf("\033[0;31mLa valeur doit être comprise entre %d et %d.\033[0m\n", min, max);
        }
    }

    /// <summary>
    /// Reads a valid double from the console, looping until successful.
    /// </summary>
    public static double ReadDouble(String prompt, String errorMsg)
    {
        while (true)
        {
            System.out.print(prompt);
            String input = _scanner.nextLine().trim();
            try
            {
                return Double.parseDouble(input);
            }
            catch (NumberFormatException e)
            {
                System.out.println("\033[0;31m" + errorMsg + "\033[0m");
            }
        }
    }

    /// <summary>
    /// Reads a valid double within a specific range [min, max] (inclusive).
    /// </summary>
    public static double ReadDoubleInRange(String prompt, double min, double max, String errorMsg)
    {
        while (true)
        {
            double val = ReadDouble(prompt, errorMsg);
            if (val >= min && val <= max)
            {
                return val;
            }
            System.out.printf("\033[0;31mLa valeur doit être comprise entre %.2f et %.2f.\033[0m\n", min, max);
        }
    }

    /// <summary>
    /// Reads a yes/no confirmation prompt, returning true for yes, false for no.
    /// </summary>
    public static boolean ReadBoolean(String prompt, String yesChar, String noChar)
    {
        String y = yesChar.trim().toLowerCase();
        String n = noChar.trim().toLowerCase();
        
        while (true)
        {
            System.out.printf("%s (%s/%s) : ", prompt, yesChar, noChar);
            String input = _scanner.nextLine().trim().toLowerCase();
            
            if (input.equals(y))
            {
                return true;
            }
            else if (input.equals(n))
            {
                return false;
            }
            System.out.printf("\033[0;31mRéponse invalide. Veuillez saisir '%s' ou '%s'.\033[0m\n", yesChar, noChar);
        }
    }

    /// <summary>
    /// Reads a choice string and validates it matches one of the specified allowed values.
    /// </summary>
    public static String ReadChoice(String prompt, String[] allowedChoices)
    {
        while (true)
        {
            String input = ReadString(prompt);
            for (String choice : allowedChoices)
            {
                if (input.equalsIgnoreCase(choice))
                {
                    return choice; // Returns the exact casing of the allowed option
                }
            }
            
            // Build error msg
            StringBuilder sb = new StringBuilder();
            sb.append("\033[0;31mChoix invalide. Options valides: [");
            for (int i = 0; i < allowedChoices.length; i++)
            {
                sb.append(allowedChoices[i]);
                if (i < allowedChoices.length - 1) sb.append(", ");
            }
            sb.append("]\033[0m");
            System.out.println(sb.toString());
        }
    }

    /// <summary>
    /// Prompts the user to press Enter to continue.
    /// </summary>
    public static void PressEnterToContinue()
    {
        System.out.print("\nAppuyez sur Entrée pour continuer...");
        _scanner.nextLine();
    }
}
