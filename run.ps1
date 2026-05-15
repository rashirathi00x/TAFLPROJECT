# Run the TAFL Flask app from PowerShell
if (-not (Test-Path .venv\Scripts\python.exe)) {
    python -m venv .venv
    .\.venv\Scripts\python.exe -m pip install -r requirements.txt
}
.\.venv\Scripts\Activate.ps1
python app.py
