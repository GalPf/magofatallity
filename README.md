# Fut SG Sports

Cartas estilo FUT com time (clube) e escudo, times de 4 a 11 jogadores, presença com fila de espera, resultados da semana, ranking, comparação e campeonato interno.
Site estático (HTML, CSS e JS puros) com servidor Node opcional para todo mundo ver os mesmos dados.

**Comece pelo [MANUAL.md](MANUAL.md): ele explica passo a passo como subir no GitHub e deixar online.**

## Rodar no seu computador

    node server.js        # abre em http://localhost:3000 (Node 18+, sem npm install)

No Windows: clique duas vezes em `rodar-local.bat`.

## Variáveis do servidor (opcionais)

- `PORT`: porta (padrão 3000).
- `SITE_PASSWORD`: pede senha para entrar no site.
- `DATA_KEY`: criptografa o arquivo de dados (AES-256-GCM). Guarde a chave.
- `DATA_DIR`: pasta onde os dados ficam (padrão `./data`).

## Estrutura

    server.js                      servidor opcional (API, senha, criptografia)
    public/index.html              o site
    public/privacidade.html        política de privacidade e LGPD (modelo)
    public/termos.html             termos de uso (modelo)
    public/assets/js/dados-iniciais.js   nomes iniciais e lista de times (edite aqui)
    public/assets/fonts/           fontes Barlow (licença OFL), servidas localmente
    deploy/                        exemplos para servidor Linux (systemd e Nginx)
    .github/workflows/pages.yml    publicação opcional no GitHub Pages

## Limites

- Sem login individual: cada pessoa escolhe o próprio nome para marcar presença.
- Sem servidor, cada navegador guarda só os próprios dados (sem criptografia).
- Os escudos são desenhados pelo site (cores e iniciais). Escudos oficiais são marcas registradas: envie imagens próprias só se tiver direito de usar.

## Créditos

Fontes: Barlow (SIL OFL 1.1).
