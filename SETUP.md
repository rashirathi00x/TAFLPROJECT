# 🚀 CompileKit Advanced - Complete Setup & Launch Guide

Welcome to CompileKit Advanced! This guide walks you through everything you need to get started.

---

## 📋 Checklist Before Starting

- [ ] Windows PowerShell available (built into Windows)
- [ ] Python 3.8+ installed (check with `python --version`)
- [ ] Virtual environment created at `d:\TAFLproject\.venv`
- [ ] Flask and Flask-CORS installed
- [ ] Project files ready in `d:\TAFLproject`

---

## 🔧 Complete Setup (First Time Only)

### Step 1: Verify Python Installation
```powershell
python --version
# Should show: Python 3.x.x
```

If you see "command not found", [install Python 3.8+](https://www.python.org)

### Step 2: Navigate to Project
```powershell
cd d:\TAFLproject
```

### Step 3: Create Virtual Environment (if not exists)
```powershell
python -m venv .venv
```

**Wait for it to complete** (30-60 seconds)

### Step 4: Activate Virtual Environment
```powershell
.\.venv\Scripts\Activate.ps1
```

**You should see** `(.venv)` appear at the start of your prompt

### Step 5: Install Dependencies
```powershell
pip install flask flask-cors
```

**Expected output:**
```
Successfully installed flask-x.x.x flask-cors-x.x.x
```

### Step 6: Verify Installation
```powershell
python -c "from flask import Flask; print('Flask OK')"
python -c "from flask_cors import CORS; print('CORS OK')"
```

---

## ▶️ Running the Server

### One-Time: Activate Environment
```powershell
cd d:\TAFLproject
.\.venv\Scripts\Activate.ps1
```

### Every Time: Start the Server
```powershell
python app_advanced.py
```

**You should see:**
```
======================================================================
CompileKit - Advanced Grammar Compiler Toolkit v2.0
======================================================================

Starting Flask server...
Open your browser to: http://localhost:5000

Available endpoints:
  POST /convert   - Convert CFG to CNF with transformation history
  POST /parse     - Parse input string using CYK algorithm
  POST /validate  - Validate grammar format
  POST /stats     - Get grammar statistics
  POST /format    - Format grammar for display
  GET  /health    - Health check

Press Ctrl+C to stop the server
======================================================================
```

### Then: Open in Browser
Navigate to: **http://localhost:5000**

---

## 🎯 First Steps in the UI

### 1. Load an Example (30 seconds)
1. In **CNF Converter** tab
2. Click a grammar in the library (e.g., "Simple Expression")
3. Click **Convert to CNF**
4. See the 4-stage transformation!

### 2. Try CYK Parsing (1 minute)
1. Switch to **CYK Parser** tab
2. Load an example grammar
3. Enter an input string (e.g., `aab`)
4. Click **Run CYK Parse**
5. See acceptance result and parsing table

### 3. Save a Grammar (2 minutes)
1. Go to **Grammar Editor** tab
2. Enter a name for your grammar
3. Click **Save**
4. See it appear in "Your Saved Grammars"

### 4. Toggle Dark Mode (10 seconds)
Click the 🌙 moon icon in the top right corner

---

## 📂 File Structure

```
d:\TAFLproject\
├── .venv/                      # Virtual environment (created by you)
│
├── [ADVANCED UI FILES]
│   ├── index_advanced.html     # Main interface
│   ├── script_advanced.js      # Tab management & API calls
│   └── style_advanced.css      # Modern styling
│
├── [BACKEND SERVER]
│   ├── app_advanced.py         # Flask server with 6 endpoints ⭐
│
├── [CORE ALGORITHMS]
│   ├── grammar_cnf.py          # CFG-to-CNF conversion
│   ├── cyk_parser.py           # CYK parsing algorithm
│
├── [DOCUMENTATION]
│   ├── README_ADVANCED.md      # Full feature guide
│   ├── VERSION_COMPARISON.md   # v1 vs v2 comparison
│   └── SETUP.md                # This file
│
└── [ORIGINAL FILES - Still work]
    ├── index.html              # Original UI
    ├── script.js               # Original JavaScript
    ├── style.css               # Original styling
    ├── app.py                  # Original Flask server
    └── README.md               # Original docs
```

---

## 🎮 Using Each Tab

### 🔄 Tab 1: CNF Converter

**Purpose:** Convert any grammar to Chomsky Normal Form

**How to use:**
1. Paste grammar or load from library
2. Check start symbol (default: S)
3. Click "Convert to CNF"
4. Click each stage to see details

**Example input:**
```
S -> AB | a
A -> BC | b
B -> b | ε
C -> c
```

**Output:**
```
✓ Original grammar
✓ After epsilon removal
✓ After unit elimination
✓ After useless removal
✓ Final CNF
+ 20+ transformation steps
```

---

### 📊 Tab 2: CYK Parser

**Purpose:** Test if strings belong to the language

**How to use:**
1. Provide a CNF grammar
2. Enter input string
3. Click "Run CYK Parse"
4. See result and table

**Example:**
```
Input grammar: S -> AB | a
              A -> a
              B -> b
Input string: aab

Result: ✓ Accepted
Table: [S in position n, n-1, n]
```

---

### 📈 Tab 3: Grammar Statistics

**Purpose:** Analyze grammar properties

**Shows automatically:**
- Number of rules
- Number of nonterminals
- Number of terminals
- Production breakdown
- Binary rule summary

---

### 📚 Tab 4: Grammar Editor

**Purpose:** Save and manage your grammars

**Built-in examples:**
1. Simple - `S -> AB | a`
2. Recursive - `S -> aAa | B`
3. List - `S -> (L) | a`
4. Expression - `E -> E + T | T`
5. If-Then-Else - `S -> if b then S else S`

**Save your own:**
1. Enter name
2. Click Save
3. All grammars saved locally (never sent to server)

---

### 🎨 Tab 5: Visualizer

**Coming soon:** Grammar structure diagrams

---

### ⚙️ Tab 6: Settings

**Options:**
- Show detailed transformation steps
- Auto-validate grammar
- Syntax highlighting

**Data:**
- Export: Save all grammars as JSON file
- Import: Load from previously exported JSON
- Dark mode: Toggle at any time (button in top right)

---

## ⌨️ Grammar Format Guide

### Valid Grammar Syntax

**Nonterminals:** Uppercase only
```
S, A, B, E, T, F, S1, START
```

**Terminals:** Lowercase, numbers, symbols
```
a, b, c, 0, 1, +, -, *, /, (, ), etc.
```

**Productions:** Use → or ->
```
S -> AB | a | ε
E -> E + T | T
```

### Common Mistakes ❌

```
❌ s -> a               # Lowercase (must be uppercase)
❌ S => a              # Wrong operator (use ->)
❌ S -> a b            # Missing | between alternatives
❌ S -> A b | c        # Mix of undefined and defined
❌ S -> a b c          # All on one side (needs CNF form)
```

### Valid Examples ✅

```
✅ S -> AB | a | ε
✅ E -> E + T | T
✅ L -> (L) | a
✅ S -> aAa | B
```

---

## 🐛 Troubleshooting

### Problem: "Port 5000 already in use"

**Cause:** Another app is running on that port

**Solution 1 - Different port:**
```powershell
python -c "from app_advanced import app; app.run(port=5001)"
# Then open: http://localhost:5001
```

**Solution 2 - Find and close other app:**
```powershell
netstat -ano | findstr :5000
# Kill the process shown
taskkill /PID <process_id> /F
```

---

### Problem: "ModuleNotFoundError: flask"

**Cause:** Flask not installed or environment not activated

**Solution 1 - Activate environment:**
```powershell
cd d:\TAFLproject
.\.venv\Scripts\Activate.ps1
```

**Solution 2 - Install Flask:**
```powershell
pip install flask flask-cors
```

---

### Problem: "Grammar validation failed"

**Check:**
1. Are nonterminals uppercase? (S, A, B, NOT s, a, b)
2. Using `->` not `=>` or `:=`?
3. Alternatives separated by `|`?
4. Using `ε` for epsilon (not `e`, `empty`, or blank)?

**Example of correct format:**
```
S -> AB | a
A -> a
B -> b | ε
```

---

### Problem: "Saved grammars disappeared"

**Cause:** Browser cleared localStorage

**Solution - Restore from backup:**
1. Go to **Settings** tab
2. Look for previously exported JSON file
3. Click **Import**
4. Select your backup file

---

### Problem: "Button clicks don't do anything"

**Solution 1 - Check console for errors:**
- Press F12 (Developer Tools)
- Click **Console** tab
- Look for red error messages

**Solution 2 - Clear browser cache:**
- Chrome: Ctrl+Shift+Delete
- Firefox: Ctrl+Shift+Delete
- Safari: Cmd+Option+E

**Solution 3 - Hard refresh:**
- Press Ctrl+Shift+R (or Cmd+Shift+R on Mac)

---

## 📊 Performance Tips

- **Large grammars** (50+ rules): May be slow
- **Long strings** (20+ characters): CYK takes longer
- **Real-time validation** can be turned off in Settings

---

## 🔐 Data & Privacy

- **No data sent externally** (only to your local server)
- **Saved grammars stored locally** in browser
- **No tracking or analytics**
- **Data persists** across browser sessions
- **Clear data** by clearing browser cache/localStorage

---

## 💡 Tips & Tricks

### Tip 1: Use Library Examples
Click library items to auto-load and test instantly without typing

### Tip 2: Export Before Updates
Export your grammars as JSON before updating the code

### Tip 3: Multiple Browsers
Open v1 in Firefox and v2 in Chrome to compare side-by-side

### Tip 4: Bookmarks
Bookmark key URLs:
- http://localhost:5000 (v2 - Advanced)
- http://localhost:5001 (v1 - Original)

### Tip 5: Automate Testing
Write a Python script to test API endpoints:
```python
import requests
url = "http://localhost:5000/convert"
data = {"grammar": "S -> a", "start_symbol": "S"}
response = requests.post(url, json=data)
print(response.json())
```

---

## 🔄 Stopping the Server

**Press:** `Ctrl+C` in PowerShell

**Expected output:**
```
^CKeyboardInterrupt
Shutdown complete.
```

Then you can close PowerShell or run other commands.

---

## 🚀 Next Steps

### After Setup Works:

1. **Explore the UI**
   - Try all 6 tabs
   - Load library examples
   - Save your own grammars

2. **Test with Examples**
   - Simple grammar (5 rules)
   - Complex grammar (20+ rules)
   - Recursive grammar

3. **Use the API**
   - Test endpoints with Python/cURL
   - Write your own client
   - Integrate with other tools

4. **Understand the Code**
   - Read `grammar_cnf.py` (core algorithm)
   - Read `app_advanced.py` (API endpoints)
   - Read `script_advanced.js` (frontend)

5. **Extend Functionality**
   - Add more example grammars
   - Implement visualizer (Tab 5)
   - Add parse tree display
   - Export to LaTeX/PDF

---

## 📞 Getting Help

### In-App Help
- Click **?** icon (top right) for built-in help

### Validate Grammar
- Use **Validate** tab in Settings
- Checks syntax without running conversion

### Check API
- Use `/health` endpoint:
  ```
  curl http://localhost:5000/health
  ```

### Review Logs
- Check Flask output in PowerShell
- Look for error messages
- Review browser console (F12)

---

## 📝 Quick Reference

| Task | Command |
|------|---------|
| Setup project | `python -m venv .venv` |
| Activate environment | `.\.venv\Scripts\Activate.ps1` |
| Install dependencies | `pip install flask flask-cors` |
| Start advanced server | `python app_advanced.py` |
| Start original server | `python app.py` |
| Stop server | `Ctrl+C` |
| Test module directly | `python grammar_cnf.py` |
| Check Python version | `python --version` |
| Open browser | http://localhost:5000 |

---

## ✅ Success Checklist

- [ ] Python 3.8+ installed
- [ ] Virtual environment activated
- [ ] Flask and Flask-CORS installed
- [ ] Server started with `python app_advanced.py`
- [ ] Browser opens http://localhost:5000
- [ ] CNF Converter tab loads
- [ ] Library example loads and converts
- [ ] Grammar saves successfully
- [ ] Dark mode toggle works
- [ ] Help menu opens

**If all checked:** You're ready to go! 🎉

---

## 📚 Documentation Files

- **README_ADVANCED.md** - Features & usage guide
- **VERSION_COMPARISON.md** - v1 vs v2 differences
- **SETUP.md** - This file
- **README.md** - Original documentation (still valid)

---

## 🎓 Learning Path

1. **Beginner** (15 min)
   - Load library examples
   - See 4-stage conversion
   - View statistics

2. **Intermediate** (30 min)
   - Write your own grammar
   - Test with CYK parser
   - Save and load grammars

3. **Advanced** (1 hour)
   - Use API endpoints
   - Write Python scripts
   - Analyze complex grammars
   - Understand algorithm steps

---

## 🏁 Ready to Start?

```powershell
# Copy and paste these 3 commands:
cd d:\TAFLproject
.\.venv\Scripts\Activate.ps1
python app_advanced.py
```

**Then open:** http://localhost:5000

**Enjoy CompileKit!** 🚀

---

Created: 2026
CompileKit Advanced v2.0
