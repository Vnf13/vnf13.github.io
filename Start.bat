@echo off
REM Sobe um servidor local na pasta deste arquivo e abre o navegador
cd /d "%~dp0"
start "" http://localhost:5500/
python -m http.server 5500
