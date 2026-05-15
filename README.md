# Advanced TAFL Compiler Toolkit 🚀

A premium, ultra-advanced web interface for Context-Free Grammar (CFG) to Chomsky Normal Form (CNF) conversion with CYK parsing algorithm. Features cutting-edge UI/UX with glassmorphism, neumorphism, and modern SaaS aesthetics.

## ✨ Premium Features

- **Glassmorphism + Neumorphism** blend for premium aesthetics
- **Dark/Light/System Theme** with smooth transitions
- **Advanced Animations** and micro-interactions
- **Responsive Design** (mobile, tablet, desktop)
- **Real-time Grammar Validation** with visual feedback
- **Interactive Visualizer** for parsing trees
- **Grammar Library** with pre-built examples
- **Export/Import** functionality
- **Performance Analytics** and statistics
- **Keyboard Shortcuts** and accessibility

## 🎨 Design System

- **Apple-level minimalism** with futuristic compiler aesthetics
- **Gradient accents** and soft shadows
- **Emoji integration** for visual hierarchy ⚙️📝🔍📊✏️🎨
- **Pixel-perfect alignment** and professional spacing
- **Smooth animations** and hover effects

## 🏗️ Architecture

- **Vanilla JavaScript** with modern ES6+ features
- **CSS Custom Properties** for theming
- **REST API Integration** with Flask backend
- **Local Storage** for persistence
- **Progressive Enhancement** approach
- **Clean separation** of concerns

## 🚀 Getting Started

### Prerequisites
- Python 3.8+ with Flask
- Modern web browser

### Quick Start
1. **Create and activate the Python environment:**
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

2. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

3. **Start the Flask server:**
   ```powershell
   python app.py
   ```

4. **Open your browser:**
   Navigate to `http://127.0.0.1:5000/index_advanced.html`

### One-step start (Windows)
```powershell
./run.ps1
```

```cmd
run.bat
```

## 📁 Project Structure

```
TAFLproject/
├── grammar_cnf.py        # Core CFG to CNF conversion algorithm
├── cyk_parser.py         # CYK parsing implementation
├── app.py                # Basic Flask REST API
├── app_advanced.py       # Advanced Flask server with features
├── index_advanced.html   # Premium web interface ⭐
├── script_advanced.js    # Advanced frontend logic
├── style_advanced.css    # Premium CSS with themes ⭐
├── index.html            # Basic web interface
├── script.js             # Basic frontend logic
├── style.css             # Basic styling
└── README.md             # This file
```

## 🎯 Key Features

### Core Functionality
- **CFG to CNF Conversion** with step-by-step visualization
- **CYK Parsing Algorithm** with parse table display
- **Grammar Validation** with real-time error checking
- **Epsilon Removal** and left recursion elimination

### Advanced UI Features
- **Collapsible Sidebar** with glassmorphism effects
- **Tab-based Navigation** with smooth transitions
- **Theme Switching** (Light/Dark/System)
- **Responsive Grid Layout** with advanced cards
- **Interactive Animations** and hover effects
- **Status Indicators** with progress bars
- **Export/Import** with drag-and-drop

### Developer Experience
- **Keyboard Shortcuts** for power users
- **Grammar Library** with common examples
- **Performance Metrics** and statistics
- **Error Handling** with user-friendly messages
- **Local Storage** for session persistence

## 🎨 Theme System

### Light Theme
Clean, bright interface perfect for daytime use

### Dark Theme
Modern dark theme with enhanced glassmorphism effects

### System Theme
Automatically matches your OS preference

## ⚡ Performance Features

- **Lazy Loading** of heavy components
- **Optimized Animations** with CSS transforms
- **Efficient DOM Updates** with virtual scrolling
- **Progressive Enhancement** for older browsers
- **Minimal Bundle Size** with tree shaking

## 🔧 Customization

### Colors
Modify CSS custom properties in `style_advanced.css`:
```css
:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  --accent: #ec4899;
  /* ... */
}
```

### Animations
Customize transition timings and easing functions for unique interactions.

### Components
Extend the component library by adding new CSS classes and JavaScript modules.

## 📱 Responsive Design

- **Desktop**: Full multi-column layout with expanded sidebar
- **Tablet**: Two-column layout with adjusted spacing
- **Mobile**: Single column with collapsible navigation

## ♿ Accessibility

- **WCAG 2.1 AA** compliant color contrasts
- **Keyboard Navigation** support
- **Screen Reader** compatibility
- **Focus Management** with visible indicators
- **Semantic HTML** structure

## 🔮 Advanced Features

- [x] **Glassmorphism Effects**
- [x] **Advanced Animations**
- [x] **Theme System**
- [x] **Responsive Design**
- [ ] **Command Palette** (⌘K style)
- [ ] **Real-time Collaboration**
- [ ] **Grammar Sharing**
- [ ] **Performance Profiling**

## 📊 Grammar Examples

### Simple Arithmetic
```
E -> E + T | T
T -> T * F | F
F -> ( E ) | id
```

### Balanced Parentheses
```
S -> ( S ) | ε
```

### Programming Language
```
program -> stmt_list
stmt_list -> stmt ; stmt_list | stmt
stmt -> id = expr | if expr then stmt | while expr do stmt
expr -> expr + term | term
term -> term * factor | factor
factor -> ( expr ) | id | number
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - feel free to use in your projects!

---

Built with ❤️ using Vanilla JavaScript, CSS, and Flask
python -m venv .venv
```

This creates a `.venv` folder with isolated Python dependencies.

### Step 3: Activate Virtual Environment

**On Windows PowerShell:**
```powershell
.\.venv\Scripts\Activate.ps1
```

**On Windows CMD:**
```cmd
.venv\Scripts\activate.bat
```

**On Mac/Linux:**
```bash
source .venv/bin/activate
```

After activation, you'll see `(.venv)` at the start of the terminal line.

### Step 4: Install Dependencies

```powershell
pip install flask flask-cors
```

---

## Running the Project

### Option A: Test Grammar Conversion (Simplest)

Run the grammar_cnf.py module directly to see a demo:

```powershell
python grammar_cnf.py
```

**Expected Output:**
```
1. ORIGINAL GRAMMAR:
A -> BC | b
B -> ε | b
C -> c
S -> AB | a

2. AFTER EPSILON REMOVAL:
A -> BC | C | b
...
[21+ transformation steps]
```

---

### Option B: Run Flask Web Server (Interactive UI)

```powershell
python app.py
```

**Expected Output:**
```
 * Serving Flask app 'app'
 * Debug mode: on
 * Running on http://127.0.0.1:5000
```

**Then:**
1. Open browser to: **http://localhost:5000**
2. Paste a grammar in the text field
3. Click "Convert to CNF" or "Run CYK"
4. View results in real-time

**To stop the server:** Press `Ctrl+C` in terminal

---

### Option C: Python Interactive Shell

Use Python REPL to test functions manually:

```powershell
python
```

Then in the Python prompt:
```python
from grammar_cnf import convert_to_cnf_with_history, format_grammar

# Define a grammar
grammar_text = """
S -> AB | a
A -> BC | b
B -> b | ε
C -> c
"""

# Convert to CNF with full history
result = convert_to_cnf_with_history(grammar_text, 'S')

# Show final CNF
print("Final CNF:")
print(format_grammar(result['final_cnf']))

# Show all transformation steps
print("\nTransformation Steps:")
for i, step in enumerate(result['trace'], 1):
    print(f"{i}. {step}")

# Exit Python
exit()
```

---

### Option D: Command-Line One-Liner

Run Python code directly without entering interactive mode:

```powershell
python -c "from grammar_cnf import get_cnf_for_backend; import json; cnf = get_cnf_for_backend('S -> AB | a\nA -> b', 'S'); print(json.dumps(cnf, indent=2))"
```

---

## API Reference

### Core Functions in `grammar_cnf.py`

#### 1. Parse Grammar Text
```python
from grammar_cnf import parse_grammar

grammar_text = "S -> AB | a\nA -> b"
grammar = parse_grammar(grammar_text)
# Returns: {'S': [('A', 'B'), ('a',)], 'A': [('b',)]}
```

#### 2. Validate Grammar (Check Format)
```python
from grammar_cnf import validate_grammar

grammar, start_symbol = validate_grammar(grammar_text, start_symbol="S")
# Returns: (grammar_dict, 'S')
# Raises ValueError if grammar is invalid
```

#### 3. Remove Epsilon Productions
```python
from grammar_cnf import remove_epsilon_productions

new_grammar, steps, new_start = remove_epsilon_productions(grammar, 'S')
# Returns: (updated_grammar, step_list, new_start_symbol)
```

#### 4. Eliminate Unit Productions
```python
from grammar_cnf import eliminate_unit_productions

new_grammar, steps = eliminate_unit_productions(grammar)
# Removes rules like A -> B
# Returns: (updated_grammar, step_list)
```

#### 5. Remove Non-Generating Symbols
```python
from grammar_cnf import remove_non_generating_symbols

new_grammar, steps = remove_non_generating_symbols(grammar)
# Removes rules that can't derive terminal strings
# Returns: (updated_grammar, step_list)
```

#### 6. Remove Unreachable Symbols
```python
from grammar_cnf import remove_unreachable_symbols

new_grammar, steps = remove_unreachable_symbols(grammar, 'S')
# Removes symbols not reachable from start
# Returns: (updated_grammar, step_list)
```

#### 7. Full CNF Conversion with History
```python
from grammar_cnf import convert_to_cnf_with_history

result = convert_to_cnf_with_history(grammar_text, 'S')
# Returns dictionary:
# {
#   'original': grammar_dict,
#   'after_epsilon': grammar_dict,
#   'after_unit': grammar_dict,
#   'after_useless': grammar_dict,
#   'final_cnf': grammar_dict,
#   'trace': [step1, step2, ...]
# }
```

#### 8. Get Final CNF Only (Backend Ready)
```python
from grammar_cnf import get_cnf_for_backend

cnf = get_cnf_for_backend(grammar_text, 'S')
# Returns: Final CNF grammar only (JSON-serializable)
```

#### 9. Format Grammar for Display
```python
from grammar_cnf import format_grammar

readable_text = format_grammar(cnf)
# Returns: "S -> AB | a\nA -> b"
```

---

## CYK Parsing

### Parse a String with CNF Grammar

```python
from cyk_parser import cyk_parse, tokenize_input
from grammar_cnf import get_cnf_for_backend

# Get CNF grammar
cnf = get_cnf_for_backend("S -> AB | a\nA -> a\nB -> b", 'S')

# Tokenize input
input_string = "aab"
tokens = tokenize_input(input_string)  # ['a', 'a', 'b']

# Run CYK parsing
accepted, table = cyk_parse(cnf, tokens, 'S')

print(f"Accepted: {accepted}")  # True or False
print(f"CYK Table: {table}")     # 3x3 parse table
```

---

## Example Walkthroughs

### Example 1: Simple Grammar

**Input:**
```
S -> AB | a
A -> BC | b
B -> b | ε
C -> c
```

**What Happens:**

1. **Epsilon Removal**: B -> ε is removed, and rules that could use B are duplicated
   - Result: S can now be "A" or "AB"

2. **Unit Elimination**: A -> C becomes A -> c (C only produces c)
   - Result: No more pure unit productions

3. **Non-generating Removal**: All symbols can generate terminals, so nothing removed

4. **Unreachable Removal**: All symbols reachable from S, so nothing removed

5. **CNF Conversion**: All rules now in A -> BC or A -> a form
   - Result: `S -> AB | BC | a | b | c`, etc.

---

### Example 2: Run from Start to Finish

```powershell
# 1. Activate environment (if not already done)
.\.venv\Scripts\Activate.ps1

# 2. Start Python
python

# 3. Inside Python:
from grammar_cnf import convert_to_cnf_with_history, format_grammar

grammar = """
S -> aAa | B
A -> a | bc
B -> b | S
"""

result = convert_to_cnf_with_history(grammar, 'S')

print("ORIGINAL:")
print(format_grammar(result['original']))

print("\nFINAL CNF:")
print(format_grammar(result['final_cnf']))

print("\nKEY STEPS:")
for step in result['trace'][:5]:
    print(f"  - {step}")

# 4. Exit
exit()
```

---

## Troubleshooting

### Problem: `ModuleNotFoundError: No module named 'flask'`

**Solution:**
```powershell
pip install flask flask-cors
```

---

### Problem: `.venv\Scripts\Activate.ps1 cannot be loaded`

**Solution (Windows PowerShell):**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\.venv\Scripts\Activate.ps1
```

---

### Problem: Port 5000 already in use

**Solution:**
```powershell
# Use a different port
python -c "from app import app; app.run(port=5001)"
```

---

### Problem: `ValueError: Grammar input is empty`

**Solution:** Make sure your grammar text:
- Has nonterminals on left side (uppercase: S, A, B, etc.)
- Uses `->` to separate left from right side
- Uses `|` to separate alternatives
- Each line is one rule

**Valid Example:**
```
S -> AB | a
A -> BC | b
```

**Invalid Examples:**
```
s -> AB        # lowercase s (nonterminals must be uppercase)
S -> AB C      # no | separator between alternatives
S => AB        # wrong operator (use ->)
```

---

### Problem: Undefined nonterminal error

**Error Message:**
```
ValueError: Undefined nonterminal symbol: X
```

**Solution:** All nonterminals on the right side must be defined. Example:

```python
# WRONG:
grammar = "S -> AX\nA -> a"  # X is undefined!

# CORRECT:
grammar = "S -> AB\nA -> a\nB -> b"  # All symbols defined
```

---

## Common Workflows

### Workflow 1: Just Convert Grammar

```powershell
python -c "
from grammar_cnf import get_cnf_for_backend, format_grammar
cnf = get_cnf_for_backend('S -> AB | a\nA -> b', 'S')
print(format_grammar(cnf))
"
```

---

### Workflow 2: See All Transformation Steps

```powershell
python -c "
from grammar_cnf import convert_to_cnf_with_history
result = convert_to_cnf_with_history('S -> AB | ε\nA -> a', 'S')
for step in result['trace']:
    print(step)
"
```

---

### Workflow 3: Use the Web UI

```powershell
python app.py
```
Then open http://localhost:5000 in your browser.

---

### Workflow 4: Test CYK Parsing

```powershell
python -c "
from grammar_cnf import get_cnf_for_backend
from cyk_parser import cyk_parse, tokenize_input

cnf = get_cnf_for_backend('S -> AB | a\nA -> a\nB -> b', 'S')
tokens = tokenize_input('aab')
accepted, table = cyk_parse(cnf, tokens, 'S')
print(f'String accepted: {accepted}')
"
```

---

## Deactivating Virtual Environment

When done working, deactivate the virtual environment:

```powershell
deactivate
```

This returns your terminal to the system Python environment.

---

## Key Takeaways

| Task | Command |
|------|---------|
| **First-time setup** | `python -m venv .venv` then `pip install flask flask-cors` |
| **Activate environment** | `.\.venv\Scripts\Activate.ps1` |
| **Test grammar conversion** | `python grammar_cnf.py` |
| **Run web server** | `python app.py` then open http://localhost:5000 |
| **Interactive Python** | `python` then `from grammar_cnf import ...` |
| **One-liner test** | `python -c "from grammar_cnf import ...;..."` |
| **Stop server** | `Ctrl+C` in terminal |
| **Deactivate environment** | `deactivate` |

---

## Next Steps

1. **Run the demo:** `python grammar_cnf.py`
2. **Try the web UI:** `python app.py`
3. **Experiment with your own grammar** in Python REPL
4. **Read the code** to understand the algorithm details
5. **Modify** and extend for your use case

---

## File Reference

- **grammar_cnf.py**: All CFG → CNF conversion logic
- **cyk_parser.py**: CYK parsing algorithm implementation
- **app.py**: Flask REST API endpoints
- **index.html**: Web interface (paste grammar, see results)
- **script.js**: Frontend logic (API calls, UI updates)
- **style.css**: Styling for web interface

---

## Notes

- All grammars must use **uppercase letters** for nonterminals (S, A, B, etc.)
- Terminals can be **lowercase letters, digits, or special characters**
- Epsilon productions are specified as `ε`, `eps`, or empty (depends on input)
- The algorithm runs in **polynomial time** suitable for educational use
- Final output is **JSON-serializable** for API integration

