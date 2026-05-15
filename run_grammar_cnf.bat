@echo off
REM One-click launcher for grammar_cnf.py
cd /d %~dp0
if not exist .venv\Scripts\python.exe (
    python -m venv .venv
    .venv\Scripts\python.exe -m pip install -r requirements.txt
)
call .venv\Scripts\activate.bat
python grammar_cnf.py
pause
