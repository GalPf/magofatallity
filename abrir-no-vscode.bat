@echo off
cd /d "%~dp0"
where code >nul 2>nul
if errorlevel 1 (
  echo VS Code nao encontrado. Instale em https://code.visualstudio.com e marque a opcao Add to PATH.
  pause
  exit /b 1
)
code .
