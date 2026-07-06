# Economia com história - Angola

Plataforma de conteúdos e comunidade sobre economia e história de Angola —
blog, educação, fóruns, quizzes e jornal — construída sobre uma instalação
[Ghost CMS](https://ghost.org/) 6.49.0 gerida por **Ghost-CLI**, em modo
desenvolvimento.

> Este repositório **não é um checkout do código-fonte do Ghost**. É o
> diretório de instalação criado e mantido pelo `ghost` CLI. O trabalho
> próprio (tema, rotas, configuração) vive em `content/`; tudo dentro de
> `versions/` é o release vendorizado do Ghost e nunca deve ser editado à
> mão (é substituído em cada `ghost update`).

## Stack

- **Ghost** 6.49.0 (Node.js, Express, Bookshelf/Knex sobre SQLite)
- **Ghost-CLI** para gestão da instância (`ghost start/stop/restart/log`)
- **Node** v24.15.0 (via nvm)
- Base de dados: **SQLite** (`content/data/ghost-local.db`)
- Tema próprio: **`economia`** (fork do tema oficial *Source*)

## Estrutura do repositório

```
.
├── config.development.json      # configuração ativa (dev)
├── content/                     # conteúdo persistente (não recriado por updates)
│   ├── data/                    # base de dados SQLite
│   ├── settings/routes.yaml     # rotas customizadas
│   └── themes/
│       ├── economia/            # ⭐ tema próprio (ativo) — ver abaixo
│       ├── source/               # symlink p/ tema Source original (não editar)
│       └── casper/               # symlink p/ tema Casper (bundled)
├── current -> versions/6.49.0   # symlink para a versão ativa do Ghost
└── versions/6.49.0/             # release vendorizado do Ghost (não editar)
```

## Tema `economia`

Tema próprio em `content/themes/economia/` (cópia real, versionável e à
prova de `ghost update` — não é um symlink para `versions/`), derivado do
tema oficial **Source**, com identidade visual e páginas customizadas.

### Identidade visual

| Token | Valor | Uso |
|---|---|---|
| `--eco-brand` | `#690002` | Cor principal (oxblood) |
| `--eco-brand-dark` | `#4a0001` | Hovers, fundos profundos |
| `--eco-gold` | `#c9a227` | Destaque/membros (complementar) |
| `--eco-paper` | `#faf7f4` | Fundo geral |
| `--eco-ink` | `#1d1414` | Texto principal |

Tipografia: **Libre Bodoni** (títulos) + **Inter** (corpo). Definido em
`content/themes/economia/assets/custom.css`, carregado depois do
`built/screen.css` no `default.hbs`. Traduções da interface em
`content/themes/economia/locales/pt.json`.

### Páginas customizadas

| Rota | Descrição |
|---|---|
| `/` | Homepage: hero (conteúdo distinto para visitante/membro), destaques (`tag:destaque`), recursos da plataforma, banda "Textos com Jindungo", nuvem de temas, últimos artigos |
| `/explorar/` | Pesquisa + filtro por tag + scroll infinito sobre a Content API |
| `/foruns/` | Fóruns da comunidade — posts com `tag:forum` |
| `/quizzes/` | Lista de quizzes disponíveis |
| `/quizzes/detalhe/?id=N` | Responder a um quiz + ranking de tentativas |
| `/textos-com-jindungo/` | Conteúdo **exclusivo para membros** — posts com `tag:jindungo` |
| `/faq/` | Perguntas frequentes (acordeão + pesquisa) |
| `/contactos/` | Informação de contacto + formulário |

As rotas estão definidas em `content/settings/routes.yaml`. **Qualquer
alteração a este ficheiro exige `ghost restart`** para ser recarregada.

## Como correr

```bash
ghost start          # arranca o Ghost (modo development)
ghost stop
ghost restart         # necessário após mudar routes.yaml ou settings na DB
ghost ls              # estado da instância
ghost log             # segue os logs
```

Site: `http://localhost:2368/`
Admin: `http://localhost:2368/ghost/`

Logs também em `content/logs/http___localhost_2368__development.log` e
`.error.log`.

## Base de dados

SQLite em `content/data/ghost-local.db`. As migrações correm automaticamente
no arranque — não há passo manual. Para repor os dados locais: parar o Ghost
e substituir/remover o ficheiro da DB (destrói posts/settings).

## Notas de desenvolvimento

- Trabalho próprio (temas, config, conteúdo) fica sempre em `content/` —
  nunca em `versions/`.
- Alterações a `routes.yaml` ou a *settings* na base de dados (tema ativo,
  cor de destaque, navegação) só têm efeito depois de `ghost restart`.
- Ver `CLAUDE.md` para orientações mais detalhadas sobre a arquitetura
  interna do Ghost (`core/server`, `core/frontend`, etc.) e sobre os scripts
  disponíveis caso seja necessário desenvolver o próprio Ghost core.
