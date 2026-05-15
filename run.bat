@echo off
REM Run the TAFL Flask app from Command Prompt
IF NOT EXIST .venv\Scripts\python.exe (
    python -m venv .venv
    .venv\Scripts\python.exe -m pip install -r requirements.txt
)
call .venv\Scripts\activate.bat
python app.py
