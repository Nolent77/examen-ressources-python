// Database of helper methods with their signatures, line numbers, and implementation codes.
const METHODS_DATABASE = [
    // === CONSOLEUI METHODS ===
    {
        name: "clear()",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 43,
        desc: "Efface l'écran du terminal et réinitialise la position du curseur en haut à gauche.",
        context: "À appeler au début de la boucle principale de votre jeu (Refresh Frame). Cela permet d'avoir un rendu statique et propre au lieu d'un défilement de journal continu dans la console.",
        rawCode: `@staticmethod
def clear():
    print("\\033[H\\033[2J", end='', flush=True)`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">clear</span>():\n    <span class="hl-type">print</span>(<span class="hl-string">"\\033[H\\033[2J"</span>, end=<span class="hl-string">''</span>, flush=<span class="hl-keyword">True</span>)`
    },
    {
        name: "draw_header(title: str, color: str)",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 48,
        desc: "Affiche un titre centré dans un cadre à double bordure de 50 caractères de large.",
        context: "Idéal pour afficher le titre principal du jeu au démarrage (ex: 'MEDIEVAL HOTEL MANAGER') ou pour séparer les grands écrans/états du jeu.",
        rawCode: `@staticmethod
def draw_header(title: str, color: str):
    width = 50
    title_len = len(title)
    padding = (width - title_len - 2) // 2
    # ...`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_header</span>(title: <span class="hl-type">str</span>, color: <span class="hl-type">str</span>):\n    width = 50\n    title_len = <span class="hl-type">len</span>(title)\n    padding = (width - title_len - 2) // 2\n    <span class="hl-comment"># ... (voir fichier pour la suite)</span>`
    },
    {
        name: "draw_panel(title: str, lines_list: list[str], color: str)",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 74,
        desc: "Affiche une boîte d'information (carte) à simple bordure de 50 caractères de large contenant plusieurs lignes.",
        context: "Idéal pour regrouper des statistiques de jeu. Cette version idiomatique itère simplement sur lines_list.",
        rawCode: `@staticmethod
def draw_panel(title: str, lines_list: list[str], color: str):
    width = 50
    lines = [color]
    # Header boundary
    # ...
    for line in lines_list:
        raw_line = ConsoleUI._strip_ansi(line)
        spacing = width - 3 - len(raw_line)
        lines.append(f"{ConsoleUI._SB_V} {line}{' ' * spacing}{ConsoleUI._SB_V}\\n")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_panel</span>(title: <span class="hl-type">str</span>, lines_list: <span class="hl-type">list</span>[<span class="hl-type">str</span>], color: <span class="hl-type">str</span>):\n    <span class="hl-comment"># ...</span>\n    <span class="hl-keyword">for</span> line <span class="hl-keyword">in</span> lines_list:\n        raw_line = ConsoleUI._strip_ansi(line)\n        spacing = width - 3 - <span class="hl-type">len</span>(raw_line)\n        lines.append(<span class="hl-string">f"{ConsoleUI._SB_V} {line}{' ' * spacing}{ConsoleUI._SB_V}\\n"</span>)`
    },
    {
        name: "draw_menu(title: str, options: list[str], color: str)",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 97,
        desc: "Génère un menu à choix numérotés enveloppé dans un Panel. Version idiomatique utilisant une compréhension de liste et enumerate().",
        context: "Utilisé pour lister les choix de l'utilisateur. En utilisant enumerate(options, start=1), on évite l'addition manuelle de i + 1.",
        rawCode: `@staticmethod
def draw_menu(title: str, options: list[str], color: str):
    menu_lines = [
        f"{ConsoleUI.CYAN}{ConsoleUI.BOLD}{i}{ConsoleUI.RESET}. {option}"
        for i, option in enumerate(options, start=1)
    ]
    ConsoleUI.draw_panel(title, menu_lines, color)`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_menu</span>(title: <span class="hl-type">str</span>, options: <span class="hl-type">list</span>[<span class="hl-type">str</span>], color: <span class="hl-type">str</span>):\n    menu_lines = [\n        <span class="hl-string">f"{ConsoleUI.CYAN}{ConsoleUI.BOLD}{i}{ConsoleUI.RESET}. {option}"</span>\n        <span class="hl-keyword">for</span> i, option <span class="hl-keyword">in</span> <span class="hl-type">enumerate</span>(options, start=1)\n    ]\n    ConsoleUI.draw_panel(title, menu_lines, color)`
    },
    {
        name: "draw_progress_bar(label: str, current: int, max_val: int, width: int, color: str)",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 108,
        desc: "Dessine une barre de progression horizontale animée (ex: HEALTH [████░░] 66%).",
        context: "Excellent pour l'immersion visuelle lors de combats ou d'actions.",
        rawCode: `@staticmethod
def draw_progress_bar(label: str, current: int, max_val: int, width: int, color: str):
    ratio = max(0.0, min(1.0, current / max_val))
    filled_width = int(ratio * width)
    empty_width = width - filled_width
    # ...`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_progress_bar</span>(label: <span class="hl-type">str</span>, current: <span class="hl-type">int</span>, max_val: <span class="hl-type">int</span>, width: <span class="hl-type">int</span>, color: <span class="hl-type">str</span>):\n    ratio = <span class="hl-type">max</span>(0.0, <span class="hl-type">min</span>(1.0, current / max_val))\n    filled_width = <span class="hl-type">int</span>(ratio * width)\n    <span class="hl-comment"># ... (voir fichier pour la suite)</span>`
    },
    {
        name: "draw_table(headers: list[str], col_widths: list[int], rows: list[list[str]])",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 126,
        desc: "Rend une grille de données (tableau) parfaitement alignée verticalement. Exploite zip() pour associer listes et largeurs.",
        context: "Utilisez-le pour afficher des listes complexes (chambres, inventaire, scores).",
        rawCode: `@staticmethod
def draw_table(headers: list[str], col_widths: list[int], rows: list[list[str]]):
    lines = []
    def draw_separator(left: str, mid: str, right: str):
        parts = [ConsoleUI._SB_H * (w + 2) for w in col_widths]
        lines.append(left + mid.join(parts) + right + "\\n")
    # ...
    for header, width in zip(headers, col_widths):
        # ...`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_table</span>(headers: <span class="hl-type">list</span>[<span class="hl-type">str</span>], col_widths: <span class="hl-type">list</span>[<span class="hl-type">int</span>], rows: <span class="hl-type">list</span>[<span class="hl-type">list</span>[<span class="hl-type">str</span>]]):\n    lines = []\n    <span class="hl-keyword">def</span> <span class="hl-name">draw_separator</span>(left: <span class="hl-type">str</span>, mid: <span class="hl-type">str</span>, right: <span class="hl-type">str</span>):\n        parts = [ConsoleUI._SB_H * (w + 2) <span class="hl-keyword">for</span> w <span class="hl-keyword">in</span> col_widths]\n        lines.append(left + mid.join(parts) + right + <span class="hl-string">"\\n"</span>)\n    <span class="hl-comment"># ... (voir fichier)</span>`
    },

    // === INPUTHELPER METHODS ===
    {
        name: "read_string(prompt: str, error_msg: str) -> str",
        class: "InputHelper",
        file: "input_helper.py",
        line: 9,
        desc: "Affiche une invite et lit une chaîne de caractères non vide. Utilise la notion de valeur Falsy.",
        context: "Saisie standard pour du texte libre (ex: nom du personnage). La validation `if val:` est très idiomatique en Python car une chaîne vide est considérée fausse.",
        rawCode: `@staticmethod
def read_string(prompt: str, error_msg: str = "Saisie invalide. La valeur ne peut pas être vide.") -> str:
    while True:
        val = input(prompt).strip()
        if val:
            return val
        print(f"\\033[0;31m{error_msg}\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_string</span>(prompt: <span class="hl-type">str</span>, error_msg: <span class="hl-type">str</span> = <span class="hl-string">"Saisie invalide..."</span>) -> <span class="hl-type">str</span>:\n    <span class="hl-keyword">while True</span>:\n        val = <span class="hl-type">input</span>(prompt).strip()\n        <span class="hl-keyword">if</span> val: <span class="hl-comment"># Idiome Python : une chaîne vide est fausse</span>\n            <span class="hl-keyword">return</span> val\n        <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31m{error_msg}\\033[0m"</span>)`
    },
    {
        name: "read_int(prompt: str, error_msg: str) -> int",
        class: "InputHelper",
        file: "input_helper.py",
        line: 22,
        desc: "Lit un nombre entier valide depuis la console selon le principe EAFP (Easier to Ask for Forgiveness than Permission).",
        context: "Plutôt que de vérifier si c'est un int (comme on ferait en Java avec un scanner), on essaie de le convertir directement, et on gère l'erreur (ValueError).",
        rawCode: `@staticmethod
def read_int(prompt: str, error_msg: str) -> int:
    while True:
        try:
            return int(input(prompt).strip())
        except ValueError:
            print(f"\\033[0;31m{error_msg}\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_int</span>(prompt: <span class="hl-type">str</span>, error_msg: <span class="hl-type">str</span>) -> <span class="hl-type">int</span>:\n    <span class="hl-keyword">while True</span>:\n        <span class="hl-keyword">try</span>:\n            <span class="hl-keyword">return int</span>(<span class="hl-type">input</span>(prompt).strip())\n        <span class="hl-keyword">except ValueError</span>:\n            <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31m{error_msg}\\033[0m"</span>)`
    },
    {
        name: "read_int_in_range(prompt: str, min_val: int, max_val: int, error_msg: str) -> int",
        class: "InputHelper",
        file: "input_helper.py",
        line: 34,
        desc: "Saisit un entier et valide qu'il se trouve bien dans la plage inclusive [min, max] via chaînage d'opérateurs.",
        context: "Le chaînage d'opérateurs (min <= val <= max) est très élégant et idiomatique en Python par rapport aux && du Java/C++.",
        rawCode: `@staticmethod
def read_int_in_range(prompt: str, min_val: int, max_val: int, error_msg: str) -> int:
    while True:
        val = InputHelper.read_int(prompt, error_msg)
        if min_val <= val <= max_val:
            return val
        print(f"\\033[0;31mLa valeur doit être comprise entre {min_val} et {max_val}.\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_int_in_range</span>(prompt: <span class="hl-type">str</span>, min_val: <span class="hl-type">int</span>, max_val: <span class="hl-type">int</span>, error_msg: <span class="hl-type">str</span>) -> <span class="hl-type">int</span>:\n    <span class="hl-keyword">while True</span>:\n        val = InputHelper.read_int(prompt, error_msg)\n        <span class="hl-keyword">if</span> min_val <= val <= max_val:\n            <span class="hl-keyword">return</span> val\n        <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31mLa valeur doit être comprise entre {min_val} et {max_val}.\\033[0m"</span>)`
    },
    {
        name: "read_double(prompt: str, error_msg: str) -> float",
        class: "InputHelper",
        file: "input_helper.py",
        line: 44,
        desc: "Lit un nombre réel (décimal) valide depuis la console avec EAFP.",
        context: "Même logique que read_int : on tente la conversion en float() et on gère l'exception éventuelle.",
        rawCode: `@staticmethod
def read_double(prompt: str, error_msg: str) -> float:
    while True:
        try:
            return float(input(prompt).strip())
        except ValueError:
            print(f"\\033[0;31m{error_msg}\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_double</span>(prompt: <span class="hl-type">str</span>, error_msg: <span class="hl-type">str</span>) -> <span class="hl-type">float</span>:\n    <span class="hl-keyword">while True</span>:\n        <span class="hl-keyword">try</span>:\n            <span class="hl-keyword">return float</span>(<span class="hl-type">input</span>(prompt).strip())\n        <span class="hl-keyword">except ValueError</span>:\n            <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31m{error_msg}\\033[0m"</span>)`
    },
    {
        name: "read_double_in_range(prompt: str, min_val: float, max_val: float, error_msg: str) -> float",
        class: "InputHelper",
        file: "input_helper.py",
        line: 53,
        desc: "Saisit un réel et valide qu'il se trouve bien dans la plage inclusive [min, max].",
        context: "Saisie de valeur décimale encadrée. Utilise également le chaînage min <= val <= max.",
        rawCode: `@staticmethod
def read_double_in_range(prompt: str, min_val: float, max_val: float, error_msg: str) -> float:
    while True:
        val = InputHelper.read_double(prompt, error_msg)
        if min_val <= val <= max_val:
            return val
        print(f"\\033[0;31mLa valeur doit être comprise entre {min_val:.2f} et {max_val:.2f}.\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_double_in_range</span>(prompt: <span class="hl-type">str</span>, min_val: <span class="hl-type">float</span>, max_val: <span class="hl-type">float</span>, error_msg: <span class="hl-type">str</span>) -> <span class="hl-type">float</span>:\n    <span class="hl-keyword">while True</span>:\n        val = InputHelper.read_double(prompt, error_msg)\n        <span class="hl-keyword">if</span> min_val <= val <= max_val:\n            <span class="hl-keyword">return</span> val\n        <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31mLa valeur doit être comprise entre {min_val:.2f} et {max_val:.2f}.\\033[0m"</span>)`
    },
    {
        name: "read_boolean(prompt: str, yes_char: str, no_char: str) -> bool",
        class: "InputHelper",
        file: "input_helper.py",
        line: 62,
        desc: "Invite à une confirmation de type oui/non (ex: o/n). Renvoie True pour oui, False pour non.",
        context: "Parfait pour valider des choix binaires (ex: 'Confirmer la libération ? (o/n)', 'Voulez-vous rejouer ? (y/n)'). Insensible à la casse.",
        rawCode: `@staticmethod
def read_boolean(prompt: str, yes_char: str, no_char: str) -> bool:
    y = yes_char.strip().lower()
    n = no_char.strip().lower()
    while True:
        val = input(f"{prompt} ({yes_char}/{no_char}) : ").strip().lower()
        if val == y: return True
        if val == n: return False
        print(f"\\033[0;31mRéponse invalide. Veuillez saisir '{yes_char}' ou '{no_char}'.\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_boolean</span>(prompt: <span class="hl-type">str</span>, yes_char: <span class="hl-type">str</span>, no_char: <span class="hl-type">str</span>) -> <span class="hl-type">bool</span>:\n    y = yes_char.strip().lower()\n    n = no_char.strip().lower()\n    <span class="hl-keyword">while True</span>:\n        val = <span class="hl-type">input</span>(<span class="hl-string">f"{prompt} ({yes_char}/{no_char}) : "</span>).strip().lower()\n        <span class="hl-keyword">if</span> val == y: <span class="hl-keyword">return True</span>\n        <span class="hl-keyword">if</span> val == n: <span class="hl-keyword">return False</span>\n        <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31mRéponse invalide...\\033[0m"</span>)`
    },
    {
        name: "read_choice(prompt: str, allowed_choices: List[str]) -> str",
        class: "InputHelper",
        file: "input_helper.py",
        line: 76,
        desc: "Valide que la saisie correspond à un mot-clé via une compréhension de dictionnaire (dictionary comprehension).",
        context: "Une compréhension de dictionnaire permet ici un accès O(1) et une vérification rapide de l'appartenance à un set de valeurs autorisées.",
        rawCode: `@staticmethod
def read_choice(prompt: str, allowed_choices: List[str]) -> str:
    allowed_lower = {choice.lower(): choice for choice in allowed_choices}
    while True:
        val = InputHelper.read_string(prompt).lower()
        if val in allowed_lower:
            return allowed_lower[val]
        choices_str = ", ".join(allowed_choices)
        print(f"\\033[0;31mChoix invalide. Options valides: [{choices_str}]\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_choice</span>(prompt: <span class="hl-type">str</span>, allowed_choices: List[<span class="hl-type">str</span>]) -> <span class="hl-type">str</span>:\n    allowed_lower = {choice.lower(): choice <span class="hl-keyword">for</span> choice <span class="hl-keyword">in</span> allowed_choices}\n    <span class="hl-keyword">while True</span>:\n        val = InputHelper.read_string(prompt).lower()\n        <span class="hl-keyword">if</span> val <span class="hl-keyword">in</span> allowed_lower:\n            <span class="hl-keyword">return</span> allowed_lower[val]\n        <span class="hl-comment"># (Gestion des erreurs)</span>`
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
        const pathValue = projectPathInput.value.trim()
            .replace(/\\+/g, "/")  // Normalise les antislashs en slashs
            .replace(/\/+/g, "/")   // Supprime les slashs multiples
            .replace(/\/$/, "");    // Retire le slash de fin

        const absoluteFilePath = `${pathValue}/${method.file}`;

        // Deep links
        const vscodeLink = `vscode://file/${absoluteFilePath}:${method.line}`;
        const globalIndex = METHODS_DATABASE.indexOf(method);

        const card = document.createElement("div");
        card.className = `method-card ${method.class === 'InputHelper' ? 'green-theme' : 'cyan-theme'}`;
        card.innerHTML = `
            <div class="method-header">
                <div class="method-title">
                    <span class="method-name">${method.name}</span>
                    <span class="method-desc">${method.desc}</span>
                </div>
                <div class="ide-actions">
                    <button onclick="openInIntelliJ(${globalIndex})" class="ide-btn idea" title="Ouvrir à la ligne ${method.line} dans PyCharm/IntelliJ">
                        <span>PyCharm</span>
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
                    <button class="copy-btn" onclick="copyToClipboard(${globalIndex})">Copier le Code</button>
                </div>
                <pre><code>${method.hlCode}</code></pre>
            </div>
        `;
        methodsList.appendChild(card);
    });
}

// IntelliJ Deep Linker with multi-stage fallbacks
window.openInIntelliJ = function(index) {
    const method = METHODS_DATABASE[index];
    const pathValue = projectPathInput.value.trim()
        .replace(/\\+/g, "/")
        .replace(/\/+/g, "/")
        .replace(/\/$/, "");
    const filePath = `${pathValue}/${method.file}`;
    const line = method.line;

    // Try both path format and query param format to bypass Windows drive letter colon bug
    const urlWithPath = `http://localhost:63342/api/file/${filePath}:${line}`;
    const urlWithQuery = `http://localhost:63342/api/file?file=${filePath}&line=${line}`;
    
    showToast("Tentative de liaison avec PyCharm/IntelliJ...");

    // 1. Try IntelliJ Built-in Web Server (Query Parameter format - safer on Windows)
    fetch(urlWithQuery, { mode: 'no-cors' })
        .then(() => {
            // Also fire the path format in case one is preferred over the other
            fetch(urlWithPath, { mode: 'no-cors' });
            showToast("Ouverture réussie dans l'IDE !");
        })
        .catch(err => {
            console.log("Local REST server unreachable, calling JetBrains Toolbox protocol...", err);
            
            // 2. Fallback to jetbrains:// protocol (Toolbox registered)
            const jetbrainsUrl = `jetbrains://pycharm/open?file=${filePath}&line=${line}`;
            window.location.href = jetbrainsUrl;
            
            // 3. Fallback to idea:// protocol if Toolbox is not installed
            setTimeout(() => {
                const ideaUrl = `pycharm://open?file=${filePath}&line=${line}`;
                window.location.href = ideaUrl;
            }, 500);
        });
};

// Clipboard Copy Helper
window.copyToClipboard = function(index) {
    const method = METHODS_DATABASE[index];
    const cleanCode = method.rawCode.replace(/\s*\/\/\s*\.\.\./g, '');
    navigator.clipboard.writeText(cleanCode).then(() => {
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
            activeClassDesc.textContent = "Gère les lectures de saisies au clavier de façon robuste.";
        }
        
        render();
    });
});

searchInput.addEventListener("input", render);
projectPathInput.addEventListener("input", render);

// Initial Load
render();
