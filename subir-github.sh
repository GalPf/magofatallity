#!/bin/sh
# Mac/Linux: sobe o projeto para um repositório vazio do GitHub.
cd "$(dirname "$0")" || exit 1
command -v git >/dev/null || { echo "Instale o Git primeiro."; exit 1; }
printf "URL do repositorio (https://github.com/USUARIO/fut-sg-sports.git): "; read URL
git init && git add . && git commit -m "Fut SG Sports" && git branch -M main
git remote remove origin 2>/dev/null; git remote add origin "$URL" && git push -u origin main
