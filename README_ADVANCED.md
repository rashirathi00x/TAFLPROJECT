# CompileKit Advanced - Setup & Usage Guide

An advanced, full-featured Context-Free Grammar to Chomsky Normal Form converter with CYK parsing, visualization, and a modern web interface.

---

## What's New in v2.0

✨ **Modern UI with Sidebar Navigation**
- 6 dedicated tool tabs
- Dark mode support
- Responsive design
- Professional styling

📊 **Enhanced Features**
- Step-by-step CNF conversion visualization (4 stages)
- Detailed transformation trace
- Grammar statistics and analysis
- Grammar library (5 pre-built examples)
- Save/load custom grammars locally
- Export/import functionality

🎨 **Better UX**
- Real-time validation
- Better error messages
- Syntax highlighting
- Table visualization for CYK
- Parse tree generation (coming soon)

---

## Quick Start

### 1. Activate Environment
```powershell
cd d:\TAFLproject
.\.venv\Scripts\Activate.ps1
```

### 2. Run Advanced Server
```powershell
python app_advanced.py
```

### 3. Open Browser
Navigate to: **http://localhost:5000**

---

## Features Overview

### Tab 1: CNF Converter
Convert any Context-Free Grammar to Chomsky Normal Form with detailed step visualization.

**Input:**
- Grammar in text format
- Start symbol

**Output:**
- Original grammar
- After epsilon removal
- After unit production elimination
- After useless symbol removal
- Final CNF
- Detailed transformation trace (20+ steps)

**Example Grammar:**
```
S -> AB | a
A -> BC | b
B -> b | ε
C -> c
```

---

### Tab 2: CYK Parser
Run the CYK dynamic programming algorithm on CNF grammars.

**Input:**
- CNF grammar
- Input string (space-separated or character-by-character)
- Start symbol

**Output:**
- Acceptance result (✓ Accepted / ✗ Rejected)
- Full CYK parsing table
- Token breakdown

**Example:**
- Grammar: `S -> AB | a`, `A -> a`, `B -> b`
- Input: `aab`
- Result: **Accepted** ✓

---

### Tab 3: Grammar Statistics
Analyze grammar properties and production rules.

**Shows:**
- Total rules count
- Number of nonterminals
- Number of terminals
- Ambiguity indicators
- Detailed production breakdown
- Terminal/binary production summary

---

### Tab 4: Grammar Editor & Library
Pre-built grammar examples + save your own grammars locally.

**Built-in Examples:**
1. **Simple Expression** - Basic CFG with epsilon
2. **Recursive Grammar** - Unit productions demo
3. **List Grammar** - Parenthesized lists
4. **Expression Grammar** - Standard arithmetic
5. **If-Then-Else** - Control flow

**Your Saved Grammars:**
- Save current grammar with custom name
- Load any saved grammar with one click
- Delete saved grammars
- All saved locally in browser (localStorage)

---

### Tab 5: Visualizer
Grammar structure visualization (coming soon).

---

### Tab 6: Settings
Preferences and export/import options.

**Display Options:**
- Show detailed steps
- Auto-validate grammar
- Syntax highlighting

**Export/Import:**
- Export all data as JSON
- Import previously exported grammars
- Backup your work

---

## API Endpoints

All features available via REST API:

```
POST /convert
├─ Input: { grammar, start_symbol }
└─ Output: original, after_epsilon, after_unit, after_useless, final_cnf, trace

POST /parse
├─ Input: { grammar, input, start_symbol }
└─ Output: accepted, table, cnf_grammar, input_tokens

POST /validate
├─ Input: { grammar }
└─ Output: valid, nonterminals, rule_count

POST /stats
├─ Input: { grammar }
└─ Output: nonterminals, terminals, total_rules, counts

POST /format
├─ Input: { grammar }
└─ Output: formatted grammar string

GET /health
└─ Output: status, service name, version
```

---

## Grammar Format

### Rules
```
NONTERMINAL -> production1 | production2 | production3
```

### Nonterminals
- **Uppercase letters:** S, A, B, X, E, T, F, etc.
- Use full uppercase only (S, S1, S_rule)

### Terminals
- **Lowercase letters:** a, b, c, x, y, z
- **Numbers:** 0-9
- **Symbols:** +, -, *, /, (, ), etc.
- **String tokens:** if, then, else, let, in, etc.

### Special Symbols
- **Epsilon (epsilon production):** `ε` or `eps` or empty alternative
- **Alternatives:** Use `|` to separate

### Valid Examples
```
S -> AB | a | ε
E -> E + T | E - T | T
A -> a | b | c
L -> (L) | a
```

### Invalid Examples
```
s -> a              # lowercase s (must be uppercase)
S => a              # wrong operator (use ->)
S -> a b            # missing | between alternatives
A -> b | c d        # d undefined (if it's a nonterminal)
```

---

## Usage Examples

### Example 1: Convert Simple Grammar
1. Open **CNF Converter** tab
2. Paste grammar:
   ```
   S -> AB | a
   A -> BC | b
   B -> b | ε
   C -> c
   ```
3. Click **Convert to CNF**
4. See 4-stage visualization with 20+ transformation steps

### Example 2: Parse a String
1. Open **CYK Parser** tab
2. Load example or paste grammar
3. Enter input string: `aab`
4. Click **Run CYK Parse**
5. View CYK table and acceptance result

### Example 3: Analyze Grammar
1. Open **Grammar Statistics** tab
2. Paste grammar
3. See breakdown:
   - Nonterminals: S, A, B, C
   - Terminals: a, b, c
   - Total rules: 8

### Example 4: Save Grammar
1. Enter grammar in **Grammar Editor** tab
2. Name it: "My Expression Grammar"
3. Click **Save**
4. Later, click **Load** to use it again

---

## Keyboard Shortcuts

| Action | Key |
|--------|-----|
| Switch to CNF tab | (click sidebar) |
| Switch to Parser tab | (click sidebar) |
| Toggle dark mode | Click moon icon |
| Open help | Click ? icon |

---

## Troubleshooting

### "Port 5000 already in use"
```powershell
python -c "from app_advanced import app; app.run(port=5001)"
```

### "ModuleNotFoundError: flask"
```powershell
pip install flask flask-cors
```

### "Grammar validation failed"
Check that:
- Nonterminals are **uppercase only** (S, A, B, etc.)
- Use `->` (not `=>` or `:=`)
- Separate alternatives with `|`
- All nonterminals are defined
- Use `ε` for epsilon (not `e` or `empty`)

### "CYK parsing failed"
Ensure:
- Grammar is valid
- Grammar is in CNF form (A → BC or A → a)
- Input string is valid
- Start symbol exists in grammar

---

## Performance

- Grammars up to ~100 rules: instant
- Input strings up to ~20 characters: instant
- CYK algorithm: O(n³ × |G|) where n = string length
- Full CNF conversion: O(|G|²) where |G| = grammar size

---

## Keyboard Navigation

- Tab through form fields
- Arrow keys in textareas
- Enter to submit forms
- Escape to close modals

---

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- All modern browsers with ES6 support

---

## Data Storage

- **Saved grammars:** Browser localStorage (persistent)
- **Settings:** Browser localStorage (persistent)
- **No data sent to server** (except during analysis)

---

## Tips & Tricks

### Tip 1: Use Library Examples
Click library items to auto-load and convert examples instantly.

### Tip 2: Copy & Paste Formats
Export data as JSON to backup and share grammars.

### Tip 3: Multi-Tab Workflows
Keep one tab open for conversion, another for parsing.

### Tip 4: Dark Mode
Reduces eye strain during long sessions. Toggle with 🌙 button.

### Tip 5: Clear Before Testing
Use "Clear" button to reset between conversions.

---

## Advanced: Using the API Programmatically

### Python Example
```python
import requests

url = "http://localhost:5000/convert"
data = {
    "grammar": "S -> AB | a\nA -> a\nB -> b",
    "start_symbol": "S"
}

response = requests.post(url, json=data)
result = response.json()

print(result['final_cnf'])
```

### JavaScript Example
```javascript
const data = {
    grammar: "S -> AB | a\nA -> a\nB -> b",
    start_symbol: "S"
};

fetch('/convert', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
.then(r => r.json())
.then(result => console.log(result.final_cnf));
```

### cURL Example
```bash
curl -X POST http://localhost:5000/convert \
  -H "Content-Type: application/json" \
  -d '{
    "grammar": "S -> AB | a\nA -> a\nB -> b",
    "start_symbol": "S"
  }'
```

---

## Project Structure

```
d:\TAFLproject\
├── index_advanced.html      # Advanced UI (tabbed interface)
├── style_advanced.css       # Modern styling
├── script_advanced.js       # Frontend logic
├── app_advanced.py          # Flask API (NEW)
├── grammar_cnf.py           # CFG-CNF conversion core
├── cyk_parser.py            # CYK algorithm
├── app.py                   # Original Flask app (deprecated)
├── index.html               # Original UI (deprecated)
├── script.js                # Original JS (deprecated)
├── style.css                # Original CSS (deprecated)
└── README.md                # Original docs
```

---

## Version History

**v2.0 (Advanced)**
- Modern tabbed interface
- Grammar library with 5 examples
- Save/load functionality
- Export/import capability
- Statistics dashboard
- Dark mode support
- Responsive design
- 6 dedicated tool tabs

**v1.0 (Original)**
- Basic UI
- CNF conversion
- CYK parsing

---

## License

Open source for educational use.

---

## Support

For issues or questions:
1. Check the **Help** (?) menu in the app
2. Review grammar format examples
3. Verify input/output using **Validate** endpoint
4. Check browser console for errors (F12)

---

## Next Steps

1. ✅ **Start the server:** `python app_advanced.py`
2. ✅ **Open the UI:** http://localhost:5000
3. ✅ **Load an example:** Click library items
4. ✅ **Explore tabs:** Try each feature
5. ✅ **Save your work:** Use Grammar Editor

---

Enjoy CompileKit! 🚀
