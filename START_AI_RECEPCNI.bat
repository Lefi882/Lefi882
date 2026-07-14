@echo off
setlocal
cd /d "%~dp0"

echo.
echo ================================================
echo   Chytra Recepcni - testovaci demo
echo ================================================
echo.
echo Oteviram demo v prohlizeci...
echo Pokud se stranka neotevre sama, otevri tento soubor:
echo %CD%\ai-recepcni-demo\index.html
echo.

start "" "%CD%\ai-recepcni-demo\index.html"

echo Hotovo. Toto okno muzes zavrit.
pause
