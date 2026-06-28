import java.util.ArrayList;

/// <summary>
/// Helper class to handle console UI formatting, borders, coloring, tables, and progress bars.
/// </summary>
public class ConsoleUI
{
    // ANSI Foreground Colors
    public static final String RESET = "\033[0m";
    public static final String BOLD = "\033[1m";
    public static final String UNDERLINE = "\033[4m";
    
    public static final String BLACK = "\033[0;31m"; // Note: standard console black is sometimes red on weird terminals, let's keep it safe
    public static final String RED = "\033[0;31m";
    public static final String GREEN = "\033[0;32m";
    public static final String YELLOW = "\033[0;33m";
    public static final String BLUE = "\033[0;34m";
    public static final String PURPLE = "\033[0;35m";
    public static final String CYAN = "\033[0;36m";
    public static final String WHITE = "\033[0;37m";

    // ANSI Background Colors
    public static final String BG_RED = "\033[41m";
    public static final String BG_GREEN = "\033[42m";
    public static final String BG_YELLOW = "\033[43m";
    public static final String BG_BLUE = "\033[44m";

    // Double borders characters
    private static final char DB_TL = '╔';
    private static final char DB_TR = '╗';
    private static final char DB_BL = '╚';
    private static final char DB_BR = '╝';
    private static final char DB_H = '═';
    private static final char DB_V = '║';

    // Single borders characters
    private static final char SB_TL = '┌';
    private static final char SB_TR = '┐';
    private static final char SB_BL = '└';
    private static final char SB_BR = '┘';
    private static final char SB_H = '─';
    private static final char SB_V = '│';

    /// <summary>
    /// Clears the terminal screen and resets cursor position to top-left.
    /// </summary>
    public static void Clear()
    {
        System.out.print("\033[H\033[2J");
        System.out.flush();
    }

    /// <summary>
    /// Draws a centered header surrounded by a double-line border.
    /// </summary>
    public static void DrawHeader(String title, String color)
    {
        int width = 50;
        int titleLen = title.length();
        int padding = (width - titleLen - 2) / 2;

        StringBuilder sb = new StringBuilder();
        sb.append(color);

        // Top Border
        sb.append(DB_TL);
        for (int i = 0; i < width - 2; i++) sb.append(DB_H);
        sb.append(DB_TR).append("\n");

        // Title Line
        sb.append(DB_V);
        for (int i = 0; i < padding; i++) sb.append(' ');
        sb.append(BOLD).append(title.toUpperCase()).append(RESET).append(color);
        
        // Correct odd spaces
        int currentLen = 1 + padding + titleLen + padding;
        while (currentLen < width - 1)
        {
            sb.append(' ');
            currentLen++;
        }
        sb.append(DB_V).append("\n");

        // Bottom Border
        sb.append(DB_BL); // Bottom-left corner
        for (int i = 0; i < width - 2; i++) sb.append(DB_H);
        sb.append(DB_BR).append(RESET).append("\n");

        System.out.print(sb.toString());
    }

    /// <summary>
    /// Draws a panel (box card) enclosing several lines of details.
    /// </summary>
    public static void DrawPanel(String title, String[] lines, String color)
    {
        int width = 50;
        StringBuilder sb = new StringBuilder();
        sb.append(color);

        // Header boundary
        sb.append(SB_TL).append(" ").append(BOLD).append(title).append(RESET).append(color).append(" ");
        int headerBorderLen = width - 4 - title.length();
        for (int i = 0; i < headerBorderLen; i++) sb.append(SB_H);
        sb.append(SB_TR).append("\n");

        // Body Content
        for (String line : lines)
        {
            sb.append(SB_V).append(" ");
            
            // Format check (ignoring ANSI codes length for length calculations)
            String rawLine = StripAnsi(line);
            sb.append(line);
            
            int spacing = width - 3 - rawLine.length();
            for (int i = 0; i < spacing; i++) sb.append(' ');
            sb.append(SB_V).append("\n");
        }

        // Footer Border
        sb.append(SB_BL);
        for (int i = 0; i < width - 2; i++) sb.append(SB_H);
        sb.append(SB_BR).append(RESET).append("\n");

        System.out.print(sb.toString());
    }

    /// <summary>
    /// Draws a visually styled menu list.
    /// </summary>
    public static void DrawMenu(String title, String[] options, String color)
    {
        String[] menuLines = new String[options.length];
        for (int i = 0; i < options.length; i++)
        {
            menuLines[i] = CYAN + BOLD + (i + 1) + RESET + ". " + options[i];
        }
        DrawPanel(title, menuLines, color);
    }

    /// <summary>
    /// Renders a horizontal progress bar (e.g. Health, Mana, Loading progress).
    /// </summary>
    public static void DrawProgressBar(String label, int current, int max, int width, String color)
    {
        float ratio = (float) current / max;
        if (ratio < 0.0f) ratio = 0.0f;
        if (ratio > 1.0f) ratio = 1.0f;

        int filledWidth = (int) (ratio * width);
        int emptyWidth = width - filledWidth;

        StringBuilder sb = new StringBuilder();
        sb.append(BOLD).append(label).append(" [").append(RESET);
        sb.append(color);
        for (int i = 0; i < filledWidth; i++) sb.append('█');
        sb.append(RESET);
        for (int i = 0; i < emptyWidth; i++) sb.append('░');
        
        int percent = (int) (ratio * 100);
        sb.append("] ").append(BOLD).append(percent).append("%").append(RESET).append("\n");

        System.out.print(sb.toString());
    }

    /// <summary>
    /// Renders a beautifully formatted grid table.
    /// </summary>
    public static void DrawTable(String[] headers, int[] colWidths, ArrayList<String[]> rows)
    {
        StringBuilder sb = new StringBuilder();

        // 1. Draw top border
        sb.append(SB_TL);
        for (int i = 0; i < colWidths.length; i++)
        {
            for (int w = 0; w < colWidths[i] + 2; w++) sb.append(SB_H);
            if (i < colWidths.length - 1) sb.append('┬');
        }
        sb.append(SB_TR).append("\n");

        // 2. Draw headers
        sb.append(SB_V);
        for (int i = 0; i < headers.length; i++)
        {
            sb.append(" ").append(BOLD).append(CYAN);
            String fmt = "%-" + colWidths[i] + "s";
            sb.append(String.format(fmt, headers[i]));
            sb.append(RESET).append(" ").append(SB_V);
        }
        sb.append("\n");

        // 3. Draw separator border
        sb.append(SB_V);
        for (int i = 0; i < colWidths.length; i++)
        {
            for (int w = 0; w < colWidths[i] + 2; w++) sb.append(SB_H);
            if (i < colWidths.length - 1) sb.append('┼');
        }
        sb.append(SB_V).append("\n");

        // 4. Draw rows
        for (String[] row : rows)
        {
            sb.append(SB_V);
            for (int i = 0; i < colWidths.length; i++)
            {
                sb.append(" ");
                String val = (i < row.length) ? row[i] : "";
                
                // Align left by default.
                // We handle formatting manually to ignore ANSI code length impact on print formatting
                String rawVal = StripAnsi(val);
                int spacesCount = colWidths[i] - rawVal.length();
                sb.append(val);
                for (int s = 0; s < spacesCount; s++) sb.append(' ');
                
                sb.append(" ").append(SB_V);
            }
            sb.append("\n");
        }

        // 5. Draw bottom border
        sb.append(SB_BL);
        for (int i = 0; i < colWidths.length; i++)
        {
            for (int w = 0; w < colWidths[i] + 2; w++) sb.append(SB_H);
            if (i < colWidths.length - 1) sb.append('┴');
        }
        sb.append(SB_BR).append("\n");

        System.out.print(sb.toString());
    }

    /// <summary>
    /// Helper to remove ANSI color codes when calculating actual string print length in console.
    /// </summary>
    private static String StripAnsi(String text)
    {
        if (text == null) return "";
        return text.replaceAll("\033\\[[0-9;]*[mK]", "");
    }
}
