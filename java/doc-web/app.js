// Database of helper methods with their signatures, line numbers, and implementation codes.
const METHODS_DATABASE = [
    // === CONSOLEUI METHODS ===
    {
        name: "Clear()",
        class: "ConsoleUI",
        file: "ConsoleUI.java",
        line: 47,
        desc: "Efface l'écran du terminal et réinitialise la position du curseur en haut à gauche.",
        context: "À appeler au début de la boucle principale de votre jeu (Refresh Frame). Cela permet d'avoir un rendu statique et propre au lieu d'un défilement de journal continu dans la console.",
        rawCode: `public static void Clear()
{
    System.out.print("\\033[H\\033[2J");
    System.out.flush();
}`,
        hlCode: `<span class="hl-keyword">public static void</span> <span class="hl-name">Clear</span>()
{
    <span class="hl-type">System</span>.out.print(<span class="hl-string">"\\033[H\\033[2J"</span>);
    <span class="hl-type">System</span>.out.flush();
}`
    },
    {
        name: "DrawHeader(String title, String color)",
        class: "ConsoleUI",
        file: "ConsoleUI.java",
        line: 56,
        desc: "Affiche un titre centré dans un cadre à double bordure de 50 caractères de large.",
        context: "Idéal pour afficher le titre principal du jeu au démarrage (ex: 'MEDIEVAL HOTEL MANAGER') ou pour séparer les grands écrans/états du jeu.",
        rawCode: `public static void DrawHeader(String title, String color)
{
    int width = 50;
    int titleLen = title.length();
    int padding = (width - titleLen - 2) / 2;

    StringBuilder sb = new StringBuilder();
    sb.append(color);

    // Top Border
    sb.append(DB_TL);
    for (int i = 0; i < width - 2; i++) sb.append(DB_H);
    sb.append(DB_TR).append("\\n");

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
    sb.append(DB_V).append("\\n");

    // Bottom Border
    sb.append(DB_BL); // Bottom-left corner
    for (int i = 0; i < width - 2; i++) sb.append(DB_H);
    sb.append(DB_BR).append(RESET).append("\\n");

    System.out.print(sb.toString());
}`,
        hlCode: `<span class="hl-keyword">public static void</span> <span class="hl-name">DrawHeader</span>(<span class="hl-type">String</span> title, <span class="hl-type">String</span> color)
{
    <span class="hl-keyword">int</span> width = 50;
    <span class="hl-keyword">int</span> titleLen = title.length();
    <span class="hl-keyword">int</span> padding = (width - titleLen - 2) / 2;

    <span class="hl-type">StringBuilder</span> sb = <span class="hl-keyword">new</span> <span class="hl-type">StringBuilder</span>();
    sb.append(color);

    <span class="hl-comment">// Top Border</span>
    sb.append(DB_TL);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; width - 2; i++) sb.append(DB_H);
    sb.append(DB_TR).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-comment">// Title Line</span>
    sb.append(DB_V);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; padding; i++) sb.append(' ');
    sb.append(BOLD).append(title.toUpperCase()).append(RESET).append(color);
    
    <span class="hl-comment">// Correct odd spaces</span>
    <span class="hl-keyword">int</span> currentLen = 1 + padding + titleLen + padding;
    <span class="hl-keyword">while</span> (currentLen &lt; width - 1)
    {
        sb.append(' ');
        currentLen++;
    }
    sb.append(DB_V).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-comment">// Bottom Border</span>
    sb.append(DB_BL);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; width - 2; i++) sb.append(DB_H);
    sb.append(DB_BR).append(RESET).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-type">System</span>.out.print(sb.toString());
}`
    },
    {
        name: "DrawPanel(String title, String[] lines, String color)",
        class: "ConsoleUI",
        file: "ConsoleUI.java",
        line: 95,
        desc: "Affiche une boîte d'information (carte) à simple bordure de 50 caractères de large contenant plusieurs lignes.",
        context: "Idéal pour regrouper des statistiques de jeu, l'état du joueur (HP, Or, Inventaire) ou des messages d'explication. Calcule dynamiquement la largeur en ignorant les codes couleurs ANSI.",
        rawCode: `public static void DrawPanel(String title, String[] lines, String color)
{
    int width = 50;
    StringBuilder sb = new StringBuilder();
    sb.append(color);

    // Header boundary
    sb.append(SB_TL).append(" ").append(BOLD).append(title).append(RESET).append(color).append(" ");
    int headerBorderLen = width - 4 - title.length();
    for (int i = 0; i < headerBorderLen; i++) sb.append(SB_H);
    sb.append(SB_TR).append("\\n");

    // Body Content
    for (String line : lines)
    {
        sb.append(SB_V).append(" ");
        String rawLine = StripAnsi(line);
        sb.append(line);
        int spacing = width - 3 - rawLine.length();
        for (int i = 0; i < spacing; i++) sb.append(' ');
        sb.append(SB_V).append("\\n");
    }

    // Footer Border
    sb.append(SB_BL);
    for (int i = 0; i < width - 2; i++) sb.append(SB_H);
    sb.append(SB_BR).append(RESET).append("\\n");

    System.out.print(sb.toString());
}`,
        hlCode: `<span class="hl-keyword">public static void</span> <span class="hl-name">DrawPanel</span>(<span class="hl-type">String</span> title, <span class="hl-type">String</span>[] lines, <span class="hl-type">String</span> color)
{
    <span class="hl-keyword">int</span> width = 50;
    <span class="hl-type">StringBuilder</span> sb = <span class="hl-keyword">new</span> <span class="hl-type">StringBuilder</span>();
    sb.append(color);

    <span class="hl-comment">// Header boundary</span>
    sb.append(SB_TL).append(<span class="hl-string">" "</span>).append(BOLD).append(title).append(RESET).append(color).append(<span class="hl-string">" "</span>);
    <span class="hl-keyword">int</span> headerBorderLen = width - 4 - title.length();
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; headerBorderLen; i++) sb.append(SB_H);
    sb.append(SB_TR).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-comment">// Body Content</span>
    <span class="hl-keyword">for</span> (<span class="hl-type">String</span> line : lines)
    {
        sb.append(SB_V).append(<span class="hl-string">" "</span>);
        <span class="hl-type">String</span> rawLine = StripAnsi(line);
        sb.append(line);
        <span class="hl-keyword">int</span> spacing = width - 3 - rawLine.length();
        <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; spacing; i++) sb.append(' ');
        sb.append(SB_V).append(<span class="hl-string">"\\n"</span>);
    }

    <span class="hl-comment">// Footer Border</span>
    sb.append(SB_BL);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; width - 2; i++) sb.append(SB_H);
    sb.append(SB_BR).append(RESET).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-type">System</span>.out.print(sb.toString());
}`
    },
    {
        name: "DrawMenu(String title, String[] options, String color)",
        class: "ConsoleUI",
        file: "ConsoleUI.java",
        line: 132,
        desc: "Génère un menu à choix numérotés enveloppé dans un Panel.",
        context: "Utilisé pour lister les choix de l'utilisateur. **⚠️ Important** : Ne mettez pas de numéros dans votre tableau d'options (ex: utilisez 'Jouer' au lieu de '1. Jouer'), car la méthode formate et ajoute la numérotation automatiquement.",
        rawCode: `public static void DrawMenu(String title, String[] options, String color)
{
    String[] menuLines = new String[options.length];
    for (int i = 0; i < options.length; i++)
    {
        menuLines[i] = CYAN + BOLD + (i + 1) + RESET + ". " + options[i];
    }
    DrawPanel(title, menuLines, color);
}`,
        hlCode: `<span class="hl-keyword">public static void</span> <span class="hl-name">DrawMenu</span>(<span class="hl-type">String</span> title, <span class="hl-type">String</span>[] options, <span class="hl-type">String</span> color)
{
    <span class="hl-type">String</span>[] menuLines = <span class="hl-keyword">new</span> <span class="hl-type">String</span>[options.length];
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; options.length; i++)
    {
        menuLines[i] = CYAN + BOLD + (i + 1) + RESET + <span class="hl-string">". "</span> + options[i];
    }
    DrawPanel(title, menuLines, color);
}`
    },
    {
        name: "DrawProgressBar(String label, int current, int max, int width, String color)",
        class: "ConsoleUI",
        file: "ConsoleUI.java",
        line: 145,
        desc: "Dessine une barre de progression horizontale animée (ex: HEALTH [████░░] 66%).",
        context: "Excellent pour l'immersion visuelle lors de combats ou d'actions (barre de vie, barre de mana, barre d'expérience, barre de chargement).",
        rawCode: `public static void DrawProgressBar(String label, int current, int max, int width, String color)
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
    sb.append("] ").append(BOLD).append(percent).append("%").append(RESET).append("\\n");

    System.out.print(sb.toString());
}`,
        hlCode: `<span class="hl-keyword">public static void</span> <span class="hl-name">DrawProgressBar</span>(<span class="hl-type">String</span> label, <span class="hl-keyword">int</span> current, <span class="hl-keyword">int</span> max, <span class="hl-keyword">int</span> width, <span class="hl-type">String</span> color)
{
    <span class="hl-keyword">float</span> ratio = (<span class="hl-keyword">float</span>) current / max;
    <span class="hl-keyword">if</span> (ratio &lt; 0.0f) ratio = 0.0f;
    <span class="hl-keyword">if</span> (ratio &gt; 1.0f) ratio = 1.0f;

    <span class="hl-keyword">int</span> filledWidth = (<span class="hl-keyword">int</span>) (ratio * width);
    <span class="hl-keyword">int</span> emptyWidth = width - filledWidth;

    <span class="hl-type">StringBuilder</span> sb = <span class="hl-keyword">new</span> <span class="hl-type">StringBuilder</span>();
    sb.append(BOLD).append(label).append(<span class="hl-string">" ["</span>).append(RESET);
    sb.append(color);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; filledWidth; i++) sb.append('█');
    sb.append(RESET);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; emptyWidth; i++) sb.append('░');
    
    <span class="hl-keyword">int</span> percent = (<span class="hl-keyword">int</span>) (ratio * 100);
    sb.append(<span class="hl-string">"] "</span>).append(BOLD).append(percent).append(<span class="hl-string">"%"</span>).append(RESET).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-type">System</span>.out.print(sb.toString());
}`
    },
    {
        name: "DrawTable(String[] headers, int[] colWidths, ArrayList<String[]> rows)",
        class: "ConsoleUI",
        file: "ConsoleUI.java",
        line: 170,
        desc: "Rend une grille de données (tableau) parfaitement alignée verticalement, en ignorant l'impact des codes de couleurs ANSI.",
        context: "Utilisez-le pour afficher des listes complexes (chambres, inventaire, scores). Choisissez des largeurs de colonnes suffisantes pour éviter les décalages de bordures.",
        rawCode: `public static void DrawTable(String[] headers, int[] colWidths, ArrayList<String[]> rows)
{
    StringBuilder sb = new StringBuilder();

    // 1. Draw top border
    sb.append(SB_TL);
    for (int i = 0; i < colWidths.length; i++)
    {
        for (int w = 0; w < colWidths[i] + 2; w++) sb.append(SB_H);
        if (i < colWidths.length - 1) sb.append('┬');
    }
    sb.append(SB_TR).append("\\n");

    // 2. Draw headers
    sb.append(SB_V);
    for (int i = 0; i < headers.length; i++)
    {
        sb.append(" ").append(BOLD).append(CYAN);
        String fmt = "%-" + colWidths[i] + "s";
        sb.append(String.format(fmt, headers[i]));
        sb.append(RESET).append(" ").append(SB_V);
    }
    sb.append("\\n");

    // 3. Draw separator border
    sb.append(SB_V);
    for (int i = 0; i < colWidths.length; i++)
    {
        for (int w = 0; w < colWidths[i] + 2; w++) sb.append(SB_H);
        if (i < colWidths.length - 1) sb.append('┼');
    }
    sb.append(SB_V).append("\\n");

    // 4. Draw rows
    for (String[] row : rows)
    {
        sb.append(SB_V);
        for (int i = 0; i < colWidths.length; i++)
        {
            sb.append(" ");
            String val = (i < row.length) ? row[i] : "";
            String rawVal = StripAnsi(val);
            int spacesCount = colWidths[i] - rawVal.length();
            sb.append(val);
            for (int s = 0; s < spacesCount; s++) sb.append(' ');
            sb.append(" ").append(SB_V);
        }
        sb.append("\\n");
    }

    // 5. Draw bottom border
    sb.append(SB_BL);
    for (int i = 0; i < colWidths.length; i++)
    {
        for (int w = 0; w < colWidths[i] + 2; w++) sb.append(SB_H);
        if (i < colWidths.length - 1) sb.append('┴');
    }
    sb.append(SB_BR).append("\\n");

    System.out.print(sb.toString());
}`,
        hlCode: `<span class="hl-keyword">public static void</span> <span class="hl-name">DrawTable</span>(<span class="hl-type">String</span>[] headers, <span class="hl-keyword">int</span>[] colWidths, <span class="hl-type">ArrayList</span>&lt;<span class="hl-type">String</span>[]&gt; rows)
{
    <span class="hl-type">StringBuilder</span> sb = <span class="hl-keyword">new</span> <span class="hl-type">StringBuilder</span>();

    <span class="hl-comment">// 1. Draw top border</span>
    sb.append(SB_TL);
    <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> i = 0; i &lt; colWidths.length; i++)
    {
        <span class="hl-keyword">for</span> (<span class="hl-keyword">int</span> w = 0; w &lt; colWidths[i] + 2; w++) sb.append(SB_H);
        <span class="hl-keyword">if</span> (i &lt; colWidths.length - 1) sb.append('┬');
    }
    sb.append(SB_TR).append(<span class="hl-string">"\\n"</span>);

    <span class="hl-comment">// ... (Code de rendu complet des lignes et séparateurs)</span>
}`
    },

    // === INPUTHELPER METHODS ===
    {
        name: "ReadString(String prompt)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 14,
        desc: "Affiche une invite et lit une chaîne de caractères non vide.",
        context: "Saisie standard pour du texte libre (ex: nom du personnage). Reprend automatiquement la boucle si l'utilisateur saisit une entrée vide.",
        rawCode: `public static String ReadString(String prompt)
{
    return ReadString(prompt, "Saisie invalide. La valeur ne peut pas être vide.");
}`,
        hlCode: `<span class="hl-keyword">public static</span> <span class="hl-type">String</span> <span class="hl-name">ReadString</span>(<span class="hl-type">String</span> prompt)
{
    <span class="hl-keyword">return</span> ReadString(prompt, <span class="hl-string">"Saisie invalide. La valeur ne peut pas être vide."</span>);
}`
    },
    {
        name: "ReadString(String prompt, String errorMsg)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 22,
        desc: "Lit une chaîne non vide avec un message d'erreur personnalisé.",
        context: "Saisie standard de texte libre, avec possibilité de personnaliser le message de validation si l'utilisateur soumet un champ vide.",
        rawCode: `public static String ReadString(String prompt, String errorMsg)
{
    while (true)
    {
        System.out.print(prompt);
        String input = _scanner.nextLine();
        if (input != null && !input.trim().isEmpty())
        {
            return input.trim();
        }
        System.out.println("\\033[0;31m" + errorMsg + "\\033[0m");
    }
}`,
        hlCode: `<span class="hl-keyword">public static</span> <span class="hl-type">String</span> <span class="hl-name">ReadString</span>(<span class="hl-type">String</span> prompt, <span class="hl-type">String</span> errorMsg)
{
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-type">System</span>.out.print(prompt);
        <span class="hl-type">String</span> input = _scanner.nextLine();
        <span class="hl-keyword">if</span> (input != <span class="hl-keyword">null</span> && !input.trim().isEmpty())
        {
            <span class="hl-keyword">return</span> input.trim();
        }
        <span class="hl-type">System</span>.out.println(<span class="hl-string">"\\033[0;31m"</span> + errorMsg + <span class="hl-string">"\\033[0m"</span>);
    }
}`
    },
    {
        name: "ReadInt(String prompt, String errorMsg)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 39,
        desc: "Lit un nombre entier valide depuis la console. Recommence en boucle si l'entrée est erronée.",
        context: "Utile pour lire un entier quelconque (ex: quantité d'or, dégâts de base). Sécurise la saisie contre les exceptions et plantages en cas de frappe alphabétique.",
        rawCode: `public static int ReadInt(String prompt, String errorMsg)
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
            System.out.println("\\033[0;31m" + errorMsg + "\\033[0m");
        }
    }
}`,
        hlCode: `<span class="hl-keyword">public static int</span> <span class="hl-name">ReadInt</span>(<span class="hl-type">String</span> prompt, <span class="hl-type">String</span> errorMsg)
{
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-type">System</span>.out.print(prompt);
        <span class="hl-type">String</span> input = _scanner.nextLine().trim();
        <span class="hl-keyword">try</span>
        {
            <span class="hl-keyword">return</span> <span class="hl-type">Integer</span>.parseInt(input);
        }
        <span class="hl-keyword">catch</span> (<span class="hl-type">NumberFormatException</span> e)
        {
            <span class="hl-type">System</span>.out.println(<span class="hl-string">"\\033[0;31m"</span> + errorMsg + <span class="hl-string">"\\033[0m"</span>);
        }
    }
}`
    },
    {
        name: "ReadIntInRange(String prompt, int min, int max, String errorMsg)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 59,
        desc: "Saisit un entier et valide qu'il se trouve bien dans la plage inclusive [min, max].",
        context: "À coupler systématiquement avec les menus d'actions (`DrawMenu`) pour forcer l'utilisateur à choisir une option valide entre 1 et N.",
        rawCode: `public static int ReadIntInRange(String prompt, int min, int max, String errorMsg)
{
    while (true)
    {
        int val = ReadInt(prompt, errorMsg);
        if (val >= min && val <= max)
        {
            return val;
        }
        System.out.printf("\\033[0;31mLa valeur doit être comprise entre %d et %d.\\033[0m\\n", min, max);
    }
}`,
        hlCode: `<span class="hl-keyword">public static int</span> <span class="hl-name">ReadIntInRange</span>(<span class="hl-type">String</span> prompt, <span class="hl-keyword">int</span> min, <span class="hl-keyword">int</span> max, <span class="hl-type">String</span> errorMsg)
{
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-keyword">int</span> val = ReadInt(prompt, errorMsg);
        <span class="hl-keyword">if</span> (val &gt;= min && val &lt;= max)
        {
            <span class="hl-keyword">return</span> val;
        }
        <span class="hl-type">System</span>.out.printf(<span class="hl-string">"\\033[0;31mLa valeur doit être comprise entre %d et %d.\\033[0m\\n"</span>, min, max);
    }
}`
    },
    {
        name: "ReadDouble(String prompt, String errorMsg)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 75,
        desc: "Lit un nombre réel (décimal) valide depuis la console. Recommence en boucle si l'entrée est erronée.",
        context: "Saisie de valeur réelle (ex: un prix, un poids, un ratio). Protège des erreurs de saisie textuelle.",
        rawCode: `public static double ReadDouble(String prompt, String errorMsg)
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
            System.out.println("\\033[0;31m" + errorMsg + "\\033[0m");
        }
    }
}`,
        hlCode: `<span class="hl-keyword">public static double</span> <span class="hl-name">ReadDouble</span>(<span class="hl-type">String</span> prompt, <span class="hl-type">String</span> errorMsg)
{
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-type">System</span>.out.print(prompt);
        <span class="hl-type">String</span> input = _scanner.nextLine().trim();
        <span class="hl-keyword">try</span>
        {
            <span class="hl-keyword">return</span> <span class="hl-type">Double</span>.parseDouble(input);
        }
        <span class="hl-keyword">catch</span> (<span class="hl-type">NumberFormatException</span> e)
        {
            <span class="hl-type">System</span>.out.println(<span class="hl-string">"\\033[0;31m"</span> + errorMsg + <span class="hl-string">"\\033[0m"</span>);
        }
    }
}`
    },
    {
        name: "ReadDoubleInRange(String prompt, double min, double max, String errorMsg)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 95,
        desc: "Saisit un réel et valide qu'il se trouve bien dans la plage inclusive [min, max].",
        context: "Saisie de valeur décimale encadrée (ex: modifier le tarif d'une chambre d'hôtel entre 10 GP et 500 GP).",
        rawCode: `public static double ReadDoubleInRange(String prompt, double min, double max, String errorMsg)
{
    while (true)
    {
        double val = ReadDouble(prompt, errorMsg);
        if (val >= min && val <= max)
        {
            return val;
        }
        System.out.printf("\\033[0;31mLa valeur doit être comprise entre %.2f et %.2f.\\033[0m\\n", min, max);
    }
}`,
        hlCode: `<span class="hl-keyword">public static double</span> <span class="hl-name">ReadDoubleInRange</span>(<span class="hl-type">String</span> prompt, <span class="hl-keyword">double</span> min, <span class="hl-keyword">double</span> max, <span class="hl-type">String</span> errorMsg)
{
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-keyword">double</span> val = ReadDouble(prompt, errorMsg);
        <span class="hl-keyword">if</span> (val &gt;= min && val &lt;= max)
        {
            <span class="hl-keyword">return</span> val;
        }
        <span class="hl-type">System</span>.out.printf(<span class="hl-string">"\\033[0;31mLa valeur doit être comprise entre %.2f et %.2f.\\033[0m\\n"</span>, min, max);
    }
}`
    },
    {
        name: "ReadBoolean(String prompt, String yesChar, String noChar)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 111,
        desc: "Invite à une confirmation de type oui/non (ex: o/n). Renvoie true pour oui, false pour non.",
        context: "Parfait pour valider des choix binaires (ex: 'Confirmer la libération ? (o/n)', 'Voulez-vous rejouer ? (y/n)'). Insensible à la casse.",
        rawCode: `public static boolean ReadBoolean(String prompt, String yesChar, String noChar)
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
        System.out.printf("\\033[0;31mRéponse invalide. Veuillez saisir '%s' ou '%s'.\\033[0m\\n", yesChar, noChar);
    }
}`,
        hlCode: `<span class="hl-keyword">public static boolean</span> <span class="hl-name">ReadBoolean</span>(<span class="hl-type">String</span> prompt, <span class="hl-type">String</span> yesChar, <span class="hl-type">String</span> noChar)
{
    <span class="hl-type">String</span> y = yesChar.trim().toLowerCase();
    <span class="hl-type">String</span> n = noChar.trim().toLowerCase();
    
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-type">System</span>.out.printf("%s (%s/%s) : ", prompt, yesChar, noChar);
        <span class="hl-type">String</span> input = _scanner.nextLine().trim().toLowerCase();
        
        if (input.equals(y))
        {
            return true;
        }
        else if (input.equals(n))
        {
            return false;
        }
        System.out.printf("\\033[0;31mRéponse invalide. Veuillez saisir '%s' ou '%s'.\\033[0m\\n", yesChar, noChar);
    }
}`
    },
    {
        name: "ReadChoice(String prompt, String[] allowedChoices)",
        class: "InputHelper",
        file: "InputHelper.java",
        line: 136,
        desc: "Valide que la saisie correspond précisément à un mot-clé de la liste fournie (casse insensible).",
        context: "Essentiel pour restreindre les entrées de l'utilisateur à des valeurs fixes prévisibles (ex: choisir une chambre existante par son ID `{'1', '2', '3'}`, ou saisir une direction `{'N', 'S', 'E', 'O'}`). Empêche le programme de manipuler des données invalides.",
        rawCode: `public static String ReadChoice(String prompt, String[] allowedChoices)
{
    while (true)
    {
        String input = ReadString(prompt);
        for (String choice : allowedChoices)
        {
            if (input.equalsIgnoreCase(choice))
            {
                return choice;
            }
        }
        
        // Build error msg
        StringBuilder sb = new StringBuilder();
        sb.append("\\033[0;31mChoix invalide. Options valides: [");
        for (int i = 0; i < allowedChoices.length; i++)
        {
            sb.append(allowedChoices[i]);
            if (i < allowedChoices.length - 1) sb.append(", ");
        }
        sb.append("]\\033[0m");
        System.out.println(sb.toString());
    }
}`,
        hlCode: `<span class="hl-keyword">public static</span> <span class="hl-type">String</span> <span class="hl-name">ReadChoice</span>(<span class="hl-type">String</span> prompt, <span class="hl-type">String</span>[] allowedChoices)
{
    <span class="hl-keyword">while</span> (<span class="hl-keyword">true</span>)
    {
        <span class="hl-type">String</span> input = ReadString(prompt);
        <span class="hl-keyword">for</span> (<span class="hl-type">String</span> choice : allowedChoices)
        {
            <span class="hl-keyword">if</span> (input.equalsIgnoreCase(choice)) <span class="hl-keyword">return</span> choice;
        }
        <span class="hl-comment">// (Gestion des erreurs de retour de choix)</span>
    }
}`
    }
];

// Active State
let currentClass = "ConsoleUI";

// DOM Elements
const projectPathInput = document.getElementById("project-path");
const searchInput = document.getElementById("search-input");
const tabButtons = document.querySelectorAll(".tab-btn");
const activeClassName = document.getElementById("active-class-name");
const activeClassDesc = document.getElementById("active-class-desc");
const methodsList = document.getElementById("methods-list");
const copyToast = document.getElementById("copy-toast");

// Toast Notification Helper
function showToast(message) {
    copyToast.textContent = message;
    copyToast.classList.add("show");
    setTimeout(() => {
        copyToast.classList.remove("show");
    }, 2500);
}

// Render Loop
function render() {
    const searchQuery = searchInput.value.toLowerCase().trim();
    
    // Filter methods
    const filtered = METHODS_DATABASE.filter(method => {
        const matchesClass = method.class === currentClass;
        const matchesSearch = method.name.toLowerCase().includes(searchQuery) || 
                              method.desc.toLowerCase().includes(searchQuery);
        return matchesClass && matchesSearch;
    });

    // Clear Container
    methodsList.innerHTML = "";

    if (filtered.length === 0) {
        methodsList.innerHTML = `<div class="no-results">Aucune méthode trouvée pour "${searchInput.value}"</div>`;
        return;
    }

    // Build Cards
    filtered.forEach(method => {
        const pathValue = projectPathInput.value.trim().replace(/\\/g, "/");
        const absoluteFilePath = `${pathValue}/${method.file}`;

        // Deep links
        const vscodeLink = `vscode://file/${absoluteFilePath}:${method.line}`;

        const card = document.createElement("div");
        card.className = `method-card ${method.class === 'InputHelper' ? 'green-theme' : 'cyan-theme'}`;
        card.innerHTML = `
            <div class="method-header">
                <div class="method-title">
                    <span class="method-name">${method.name}</span>
                    <span class="method-desc">${method.desc}</span>
                </div>
                <div class="ide-actions">
                    <button onclick="openInIntelliJ('${absoluteFilePath}', ${method.line})" class="ide-btn idea" title="Ouvrir à la ligne ${method.line} dans IntelliJ">
                        <span>IntelliJ</span>
                        <span>(L. ${method.line})</span>
                    </button>
                    <a href="${vscodeLink}" class="ide-btn vscode" title="Ouvrir à la ligne ${method.line} dans VS Code">
                        <span>VS Code</span>
                        <span>(L. ${method.line})</span>
                    </a>
                </div>
            </div>
            <div class="method-meta">
                <strong>Contexte & Usage :</strong> ${method.context}
            </div>
            <div class="code-container">
                <div class="code-header">
                    <span>${method.file} : Ligne ${method.line}</span>
                    <button class="copy-btn" onclick="copyToClipboard(\`${method.rawCode.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)">Copier le Code</button>
                </div>
                <pre><code>${method.hlCode}</code></pre>
            </div>
        `;
        methodsList.appendChild(card);
    });
}

// IntelliJ Deep Linker with multi-stage fallbacks
window.openInIntelliJ = function(filePath, line) {
    // Try both path format and query param format to bypass Windows drive letter colon bug
    const urlWithPath = `http://localhost:63342/api/file/${filePath}:${line}`;
    const urlWithQuery = `http://localhost:63342/api/file?file=${filePath}&line=${line}`;
    
    showToast("Tentative de liaison avec IntelliJ...");

    // 1. Try IntelliJ Built-in Web Server (Query Parameter format - safer on Windows)
    fetch(urlWithQuery, { mode: 'no-cors' })
        .then(() => {
            // Also fire the path format in case one is preferred over the other
            fetch(urlWithPath, { mode: 'no-cors' });
            showToast("Ouverture réussie dans IntelliJ !");
        })
        .catch(err => {
            console.log("Local REST server unreachable, calling JetBrains Toolbox protocol...", err);
            
            // 2. Fallback to jetbrains:// protocol (Toolbox registered)
            const jetbrainsUrl = `jetbrains://idea/open?file=${filePath}&line=${line}`;
            window.location.href = jetbrainsUrl;
            
            // 3. Fallback to idea:// protocol if Toolbox is not installed
            setTimeout(() => {
                const ideaUrl = `idea://open?file=${filePath}&line=${line}`;
                window.location.href = ideaUrl;
            }, 500);
        });
};

// Clipboard Copy Helper
window.copyToClipboard = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast("Code copié dans le presse-papiers !");
    });
};

// Event Listeners
tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        tabButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        
        currentClass = btn.dataset.class;
        
        if (currentClass === "ConsoleUI") {
            activeClassName.textContent = "ConsoleUI";
            activeClassDesc.textContent = "Gère le rendu visuel dans le terminal : couleurs ANSI, bordures, titres, barres de progression et grilles.";
        } else {
            activeClassName.textContent = "InputHelper";
            activeClassDesc.textContent = "Gère les lectures de saisies au clavier de façon robuste, en évitant les blocages de buffer du Scanner.";
        }
        
        render();
    });
});

searchInput.addEventListener("input", render);
projectPathInput.addEventListener("input", render);

// Initial Load
render();
