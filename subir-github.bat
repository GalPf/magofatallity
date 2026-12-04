@echo off
cd /d "%~dp0"
where git >nul 2>nul
if errorlevel 1 (
  echo Git nao encontrado. Instale em https://git-scm.com e tente de novo.
  pause
  exit /b 1
)
echo.
echo Cole a URL do repositorio vazio que voce criou no GitHub.
echo Exemplo: https://github.com/SEU-USUARIO/fut-sg-sports.git
set /p URL=URL: 
git init
git add .
git commit -m "Fut SG Sports"
git branch -M main
git remote remove origin >nul 2>nul
git remote add origin %URL%
git push -u origin main
echo.
echo Pronto. Se pediu login, entre pela janela do navegador. Confira o repositorio no GitHub.
pause
