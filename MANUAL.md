# Manual: subir o Fut SG Sports no GitHub e deixar online

Tempo: cerca de 30 minutos. Nada aqui exige saber programar.

## 0. Qual caminho escolher

| Quero... | Caminho | Custo | Os dados ficam |
|---|---|---|---|
| Só mostrar o visual e testar | **A. GitHub Pages** | grátis | separados em cada celular/computador |
| Todo mundo ver a mesma lista de presença, times e resultados | **B. Servidor próprio** | o que você já paga pelo servidor | compartilhados, com senha e criptografia |
| Igual ao B, sem mexer em servidor Linux | **C. Render** | pago (precisa de disco) | compartilhados |

Importante:

- **GitHub Pages grátis exige repositório público.** Então os nomes dos colegas (arquivo `public/assets/js/dados-iniciais.js`) e a logo da SG ficariam públicos. Antes de publicar assim, apague ou troque os nomes nesse arquivo e confirme o uso da logo.
- **Para todo mundo brincar junto** (presença, times, resultados iguais para todos), use o caminho B ou C. O Pages não guarda dados compartilhados.
- O plano gratuito do Render perde os arquivos a cada reinício e dorme após 15 minutos sem acesso. Para guardar os dados ali é preciso um plano pago com disco.
- Mantenha o repositório **privado** quando usar B ou C.

---

## 1. Instalar os programas (uma vez só)

1. **Git**: https://git-scm.com/downloads. Instale clicando em "Next" até o fim.
2. **VS Code**: https://code.visualstudio.com. Na instalação, marque **"Add to PATH"** e **"Open with Code"**.
3. **Node.js** (versão LTS): https://nodejs.org. Instale clicando em "Next".
4. Reinicie o computador.

## 2. Abrir o projeto no VS Code

1. Extraia o arquivo `fut-sg-sports.zip` (botão direito, "Extrair tudo") em uma pasta fácil, por exemplo `C:\projetos\fut-sg-sports`.
2. **Jeito fácil:** dentro da pasta, dê dois cliques em `abrir-no-vscode.bat`.
3. **Outro jeito:** abra o VS Code, clique em **File > Open Folder** e escolha a pasta `fut-sg-sports`.
4. **Pelo terminal:** abra o Prompt de Comando e rode:

        cd C:\projetos\fut-sg-sports
        code .

## 3. Testar no seu computador

- Dê dois cliques em `rodar-local.bat`. O navegador abre em `http://localhost:3000`.
- Ou, no VS Code, abra o terminal (**Terminal > New Terminal**) e rode `node server.js`.
- Teste: criar uma carta com foto, escolher o time, montar um time. Para parar, feche a janela ou aperte `Ctrl + C`.

## 4. Criar o repositório no GitHub

1. Entre em https://github.com e faça login (ou crie a conta em **Sign up**).
2. No canto superior direito, clique no **+** e em **New repository**.
3. **Repository name:** `fut-sg-sports`.
4. Escolha **Private** (recomendado). Para o caminho A escolha **Public**.
5. **Não marque** "Add a README", ".gitignore" nem "license". O repositório precisa nascer vazio.
6. Clique em **Create repository**. Copie a URL que aparece, parecida com `https://github.com/SEU-USUARIO/fut-sg-sports.git`.

## 5. Subir o código (escolha um jeito)

### Jeito 1: arquivo pronto (Windows)

1. Dê dois cliques em `subir-github.bat`.
2. Cole a URL do repositório e aperte Enter.
3. Na primeira vez abre uma janela do navegador pedindo login no GitHub. Entre e autorize.
4. Atualize a página do repositório no GitHub: os arquivos devem aparecer.

No Mac ou Linux use `./subir-github.sh`.

### Jeito 2: pelo VS Code (sem comandos)

1. No VS Code, clique no ícone **Source Control** (barra da esquerda, o terceiro ícone).
2. Clique em **Initialize Repository**.
3. Escreva uma mensagem (ex.: `primeira versão`) e clique em **Commit**. Se perguntar sobre "stage changes", clique em **Yes**.
4. Clique em **Publish Branch**, escolha **Publish to GitHub private repository** e confirme o login.

### Jeito 3: comandos

Abra o terminal do VS Code na pasta do projeto e rode, trocando a URL:

    git init
    git add .
    git commit -m "Fut SG Sports"
    git branch -M main
    git remote add origin https://github.com/SEU-USUARIO/fut-sg-sports.git
    git push -u origin main

Se o Git reclamar de "Please tell me who you are", rode antes:

    git config --global user.name "Seu Nome"
    git config --global user.email "seu-email@exemplo.com"

---

## 6A. Caminho A: GitHub Pages (visual, grátis)

1. O repositório precisa ser **Public** (Settings > General > Danger Zone > Change visibility).
2. Antes disso, troque os nomes em `public/assets/js/dados-iniciais.js` se não quiser nomes reais públicos.
3. No repositório, vá em **Settings > Pages**. Em **Build and deployment > Source**, escolha **GitHub Actions**.
4. Vá na aba **Actions**, clique em **Publicar no GitHub Pages** e em **Run workflow**.
5. Espere o círculo ficar verde. O endereço é `https://SEU-USUARIO.github.io/fut-sg-sports/`. Mande o link para os amigos.

Lembrete: cada pessoa vê só os dados do próprio navegador.

## 6B. Caminho B: servidor próprio (Linux Ubuntu)

Você precisa de um servidor com acesso SSH e, de preferência, um domínio apontado para o IP dele.

1. Entre no servidor: `ssh usuario@IP-DO-SERVIDOR`.
2. Instale Node, Git e Nginx:

        curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
        sudo apt install -y nodejs git nginx

3. Baixe o código. Como o repositório é privado, crie um token: no GitHub, **Settings (do seu perfil) > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token**, dê acesso só a este repositório com permissão **Contents: Read-only**. Depois:

        sudo git clone https://github.com/SEU-USUARIO/fut-sg-sports.git /opt/fut-sg-sports

   Quando pedir usuário, digite seu usuário do GitHub; na senha, cole o token.
4. Crie o usuário do serviço e a pasta dos dados:

        sudo useradd -r -s /usr/sbin/nologin futsg
        sudo mkdir -p /var/lib/fut-sg-sports
        sudo chown futsg /var/lib/fut-sg-sports

5. Copie o serviço e **edite a senha e a chave**:

        sudo cp /opt/fut-sg-sports/deploy/fut-sg-sports.service /etc/systemd/system/
        sudo nano /etc/systemd/system/fut-sg-sports.service

   Troque `SITE_PASSWORD` (a senha que os amigos vão digitar) e `DATA_KEY` (chave longa, anote em lugar seguro). Salve com `Ctrl + O`, Enter, `Ctrl + X`.
6. Ligue o serviço:

        sudo systemctl daemon-reload
        sudo systemctl enable --now fut-sg-sports
        sudo systemctl status fut-sg-sports

   Deve aparecer **active (running)**.
7. Configure o Nginx (troque `meusite.com.br` pelo seu domínio):

        sudo cp /opt/fut-sg-sports/deploy/nginx.conf /etc/nginx/sites-available/fut-sg-sports
        sudo nano /etc/nginx/sites-available/fut-sg-sports
        sudo ln -s /etc/nginx/sites-available/fut-sg-sports /etc/nginx/sites-enabled/
        sudo nginx -t && sudo systemctl reload nginx

8. Ligue o HTTPS (grátis):

        sudo apt install -y certbot python3-certbot-nginx
        sudo certbot --nginx -d meusite.com.br

9. Abra `https://meusite.com.br`. O navegador pede usuário e senha: use qualquer usuário e a senha do passo 5.

**Atualizar o site depois:**

    cd /opt/fut-sg-sports && sudo git pull && sudo systemctl restart fut-sg-sports

**Backup:** copie a pasta `/var/lib/fut-sg-sports` de vez em quando e guarde a `DATA_KEY`. Sem a chave os dados não abrem.

## 6C. Caminho C: Render

1. Crie conta em https://render.com e conecte o GitHub (**Sign up with GitHub**).
2. Clique em **New > Web Service** e escolha o repositório `fut-sg-sports` (autorize o acesso ao repositório privado).
3. Preencha: **Runtime:** Node. **Build Command:** deixe vazio. **Start Command:** `node server.js`.
4. Em **Instance Type** escolha um plano **pago**, pois só planos pagos aceitam disco.
5. Em **Environment Variables** crie: `SITE_PASSWORD` (a senha), `DATA_KEY` (chave longa) e `DATA_DIR` com valor `/var/data`.
6. Em **Disks > Add Disk**, use **Mount Path** `/var/data` e o menor tamanho.
7. Clique em **Create Web Service**. Quando ficar **Live**, abra o endereço `https://nome.onrender.com` e entre com a senha.

---

## 7. Antes de chamar o pessoal

1. Preencha os campos **[entre colchetes]** em `public/privacidade.html` e `public/termos.html` (responsável, e-mail, datas, foro) e peça para o jurídico revisar.
2. Troque os nomes e confira a logo em `public/assets/js/dados-iniciais.js` e `public/assets/img/`.
3. Avise os colegas, deixe a participação voluntária e só coloque foto de quem autorizou.
4. Teste no celular: criar carta com foto, marcar "Vou", equilibrar times, lançar um resultado.
5. Mande o link e a senha em um grupo fechado.

## 8. Problemas comuns

- **A foto não aparece:** use uma imagem JPG ou PNG. Para recortar, suba o controle "Remover fundo" aos poucos.
- **`git push` pede senha e falha:** use a janela de login do navegador (Git Credential Manager) ou um token do GitHub no lugar da senha.
- **`node` não é reconhecido:** instale o Node.js e reinicie o computador.
- **Servidor não abre:** `sudo journalctl -u fut-sg-sports -n 50` mostra o erro.
- **Esqueci a `DATA_KEY`:** os dados criptografados não podem ser recuperados. Apague `state.bin` para começar do zero.
- **Dois amigos salvaram juntos e apareceu um aviso:** a tela já atualiza; basta repetir a ação.
