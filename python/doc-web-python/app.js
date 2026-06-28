// Database of helper methods with their signatures, line numbers, and implementation codes.
const METHODS_DATABASE = [
    // === CONSOLEUI METHODS ===
    {
        name: "clear()",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 36,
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
        line: 40,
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
        line: 64,
        desc: "Affiche une boîte d'information (carte) à simple bordure de 50 caractères de large contenant plusieurs lignes.",
        context: "Idéal pour regrouper des statistiques de jeu, l'état du joueur (HP, Or, Inventaire) ou des messages d'explication.",
        rawCode: `@staticmethod
def draw_panel(title: str, lines_list: list[str], color: str):
    width = 50
    lines = []
    lines.append(color)
    # ...`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_panel</span>(title: <span class="hl-type">str</span>, lines_list: <span class="hl-type">list</span>[<span class="hl-type">str</span>], color: <span class="hl-type">str</span>):\n    width = 50\n    lines = []\n    lines.append(color)\n    <span class="hl-comment"># ... (voir fichier pour la suite)</span>`
    },
    {
        name: "draw_menu(title: str, options: list[str], color: str)",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 82,
        desc: "Génère un menu à choix numérotés enveloppé dans un Panel.",
        context: "Utilisé pour lister les choix de l'utilisateur.",
        rawCode: `@staticmethod
def draw_menu(title: str, options: list[str], color: str):
    menu_lines = []
    for i, option in enumerate(options):
        menu_lines.append(f"{ConsoleUI.CYAN}{ConsoleUI.BOLD}{i + 1}{ConsoleUI.RESET}. {option}")
    ConsoleUI.draw_panel(title, menu_lines, color)`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_menu</span>(title: <span class="hl-type">str</span>, options: <span class="hl-type">list</span>[<span class="hl-type">str</span>], color: <span class="hl-type">str</span>):\n    menu_lines = []\n    <span class="hl-keyword">for</span> i, option <span class="hl-keyword">in</span> <span class="hl-type">enumerate</span>(options):\n        menu_lines.append(<span class="hl-string">f"{ConsoleUI.CYAN}{ConsoleUI.BOLD}{i + 1}{ConsoleUI.RESET}. {option}"</span>)\n    ConsoleUI.draw_panel(title, menu_lines, color)`
    },
    {
        name: "draw_progress_bar(label: str, current: int, max_val: int, width: int, color: str)",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 89,
        desc: "Dessine une barre de progression horizontale animée (ex: HEALTH [████░░] 66%).",
        context: "Excellent pour l'immersion visuelle lors de combats ou d'actions.",
        rawCode: `@staticmethod
def draw_progress_bar(label: str, current: int, max_val: int, width: int, color: str):
    ratio = current / max_val
    ratio = max(0.0, min(1.0, ratio))
    # ...`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_progress_bar</span>(label: <span class="hl-type">str</span>, current: <span class="hl-type">int</span>, max_val: <span class="hl-type">int</span>, width: <span class="hl-type">int</span>, color: <span class="hl-type">str</span>):\n    ratio = current / max_val\n    ratio = <span class="hl-type">max</span>(0.0, <span class="hl-type">min</span>(1.0, ratio))\n    <span class="hl-comment"># ... (voir fichier pour la suite)</span>`
    },
    {
        name: "draw_table(headers: list[str], col_widths: list[int], rows: list[list[str]])",
        class: "ConsoleUI",
        file: "console_ui.py",
        line: 108,
        desc: "Rend une grille de données (tableau) parfaitement alignée verticalement.",
        context: "Utilisez-le pour afficher des listes complexes (chambres, inventaire, scores).",
        rawCode: `@staticmethod
def draw_table(headers: list[str], col_widths: list[int], rows: list[list[str]]):
    lines = []
    # 1. Draw top border
    # ...`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">draw_table</span>(headers: <span class="hl-type">list</span>[<span class="hl-type">str</span>], col_widths: <span class="hl-type">list</span>[<span class="hl-type">int</span>], rows: <span class="hl-type">list</span>[<span class="hl-type">list</span>[<span class="hl-type">str</span>]]):\n    lines = []\n    <span class="hl-comment"># 1. Draw top border</span>\n    <span class="hl-comment"># ... (voir fichier pour la suite)</span>`
    },

    // === INPUTHELPER METHODS ===
    {
        name: "read_string(prompt: str, error_msg: str) -> str",
        class: "InputHelper",
        file: "input_helper.py",
        line: 6,
        desc: "Affiche une invite et lit une chaîne de caractères non vide.",
        context: "Saisie standard pour du texte libre (ex: nom du personnage). Reprend automatiquement la boucle si l'utilisateur saisit une entrée vide.",
        rawCode: `@staticmethod
def read_string(prompt: str, error_msg: str = "Saisie invalide. La valeur ne peut pas être vide.") -> str:
    while True:
        val = input(prompt)
        if val is not None and val.strip() != "":
            return val.strip()
        print(f"\\033[0;31m{error_msg}\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_string</span>(prompt: <span class="hl-type">str</span>, error_msg: <span class="hl-type">str</span> = <span class="hl-string">"Saisie invalide..."</span>) -> <span class="hl-type">str</span>:\n    <span class="hl-keyword">while True</span>:\n        val = <span class="hl-type">input</span>(prompt)\n        <span class="hl-keyword">if</span> val <span class="hl-keyword">is not None and</span> val.strip() != <span class="hl-string">""</span>:\n            <span class="hl-keyword">return</span> val.strip()\n        <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31m{error_msg}\\033[0m"</span>)`
    },
    {
        name: "read_int(prompt: str, error_msg: str) -> int",
        class: "InputHelper",
        file: "input_helper.py",
        line: 15,
        desc: "Lit un nombre entier valide depuis la console. Recommence en boucle si l'entrée est erronée.",
        context: "Utile pour lire un entier quelconque (ex: quantité d'or, dégâts de base). Sécurise la saisie contre les exceptions et plantages.",
        rawCode: `@staticmethod
def read_int(prompt: str, error_msg: str) -> int:
    while True:
        val = input(prompt).strip()
        try:
            return int(val)
        except ValueError:
            print(f"\\033[0;31m{error_msg}\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_int</span>(prompt: <span class="hl-type">str</span>, error_msg: <span class="hl-type">str</span>) -> <span class="hl-type">int</span>:\n    <span class="hl-keyword">while True</span>:\n        val = <span class="hl-type">input</span>(prompt).strip()\n        <span class="hl-keyword">try</span>:\n            <span class="hl-keyword">return int</span>(val)\n        <span class="hl-keyword">except ValueError</span>:\n            <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31m{error_msg}\\033[0m"</span>)`
    },
    {
        name: "read_int_in_range(prompt: str, min_val: int, max_val: int, error_msg: str) -> int",
        class: "InputHelper",
        file: "input_helper.py",
        line: 25,
        desc: "Saisit un entier et valide qu'il se trouve bien dans la plage inclusive [min, max].",
        context: "À coupler systématiquement avec les menus d'actions (`draw_menu`) pour forcer l'utilisateur à choisir une option valide entre 1 et N.",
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
        line: 35,
        desc: "Lit un nombre réel (décimal) valide depuis la console. Recommence en boucle si l'entrée est erronée.",
        context: "Saisie de valeur réelle (ex: un prix, un poids, un ratio). Protège des erreurs de saisie textuelle.",
        rawCode: `@staticmethod
def read_double(prompt: str, error_msg: str) -> float:
    while True:
        val = input(prompt).strip()
        try:
            return float(val)
        except ValueError:
            print(f"\\033[0;31m{error_msg}\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_double</span>(prompt: <span class="hl-type">str</span>, error_msg: <span class="hl-type">str</span>) -> <span class="hl-type">float</span>:\n    <span class="hl-keyword">while True</span>:\n        val = <span class="hl-type">input</span>(prompt).strip()\n        <span class="hl-keyword">try</span>:\n            <span class="hl-keyword">return float</span>(val)\n        <span class="hl-keyword">except ValueError</span>:\n            <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31m{error_msg}\\033[0m"</span>)`
    },
    {
        name: "read_double_in_range(prompt: str, min_val: float, max_val: float, error_msg: str) -> float",
        class: "InputHelper",
        file: "input_helper.py",
        line: 45,
        desc: "Saisit un réel et valide qu'il se trouve bien dans la plage inclusive [min, max].",
        context: "Saisie de valeur décimale encadrée (ex: modifier le tarif d'une chambre d'hôtel entre 10 GP et 500 GP).",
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
        line: 55,
        desc: "Invite à une confirmation de type oui/non (ex: o/n). Renvoie True pour oui, False pour non.",
        context: "Parfait pour valider des choix binaires (ex: 'Confirmer la libération ? (o/n)', 'Voulez-vous rejouer ? (y/n)'). Insensible à la casse.",
        rawCode: `@staticmethod
def read_boolean(prompt: str, yes_char: str, no_char: str) -> bool:
    y = yes_char.strip().lower()
    n = no_char.strip().lower()
    while True:
        val = input(f"{prompt} ({yes_char}/{no_char}) : ").strip().lower()
        if val == y: return True
        elif val == n: return False
        print(f"\\033[0;31mRéponse invalide. Veuillez saisir '{yes_char}' ou '{no_char}'.\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_boolean</span>(prompt: <span class="hl-type">str</span>, yes_char: <span class="hl-type">str</span>, no_char: <span class="hl-type">str</span>) -> <span class="hl-type">bool</span>:\n    y = yes_char.strip().lower()\n    n = no_char.strip().lower()\n    <span class="hl-keyword">while True</span>:\n        val = <span class="hl-type">input</span>(<span class="hl-string">f"{prompt} ({yes_char}/{no_char}) : "</span>).strip().lower()\n        <span class="hl-keyword">if</span> val == y: <span class="hl-keyword">return True</span>\n        <span class="hl-keyword">elif</span> val == n: <span class="hl-keyword">return False</span>\n        <span class="hl-type">print</span>(<span class="hl-string">f"\\033[0;31mRéponse invalide...\\033[0m"</span>)`
    },
    {
        name: "read_choice(prompt: str, allowed_choices: list[str]) -> str",
        class: "InputHelper",
        file: "input_helper.py",
        line: 70,
        desc: "Valide que la saisie correspond précisément à un mot-clé de la liste fournie (casse insensible).",
        context: "Essentiel pour restreindre les entrées de l'utilisateur à des valeurs fixes prévisibles.",
        rawCode: `@staticmethod
def read_choice(prompt: str, allowed_choices: list[str]) -> str:
    while True:
        val = InputHelper.read_string(prompt)
        for choice in allowed_choices:
            if val.lower() == choice.lower():
                return choice
        choices_str = ", ".join(allowed_choices)
        print(f"\\033[0;31mChoix invalide. Options valides: [{choices_str}]\\033[0m")`,
        hlCode: `<span class="hl-keyword">@staticmethod</span>\n<span class="hl-keyword">def</span> <span class="hl-name">read_choice</span>(prompt: <span class="hl-type">str</span>, allowed_choices: <span class="hl-type">list</span>[<span class="hl-type">str</span>]) -> <span class="hl-type">str</span>:\n    <span class="hl-keyword">while True</span>:\n        val = InputHelper.read_string(prompt)\n        <span class="hl-keyword">for</span> choice <span class="hl-keyword">in</span> allowed_choices:\n            <span class="hl-keyword">if</span> val.lower() == choice.lower():\n                <span class="hl-keyword">return</span> choice\n        <span class="hl-comment"># (Gestion des erreurs)</span>`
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
