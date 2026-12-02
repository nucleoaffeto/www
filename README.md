# www
Site Institucional do Nucleo Affeto

Feito com [Astro](https://docs.astro.build). Todo o contato com pacientes é pelo WhatsApp (não há formulário).

## Rodando localmente

Requer Node.js `>=22.23.4`.

```sh
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:4321
npm run build     # gera o site estático em ./dist
npm run preview   # serve o ./dist localmente
```

## Estrutura

```text
public/                  arquivos servidos como estão (imagens, js/script.js)
src/
├── data/
│   ├── site.ts          telefone, WhatsApp, e-mail, endereço, redes sociais, lista de especialidades, galeria
│   └── especialidades.ts conteúdo das páginas /especialidade/[slug]
├── components/          Header, Footer, ContactSection, Gallery, ServiceCard, Icon
├── layouts/Layout.astro <head> (SEO, Open Graph, Google Tag Manager) + estrutura comum
├── pages/
│   ├── index.astro      /
│   ├── sobre.astro      /sobre
│   ├── servicos.astro   /servicos
│   ├── contato.astro    /contato
│   └── especialidade/[slug].astro   /especialidade/<slug> (9 páginas geradas)
└── styles/              global.css e especialidade.css
```

### Tarefas comuns

- **Mudar telefone, e-mail ou endereço:** `src/data/site.ts`
- **Editar o texto de uma especialidade:** `src/data/especialidades.ts`
- **Adicionar uma especialidade:** inclua-a em `SERVICES` (`site.ts`) e em `ESPECIALIDADES` (`especialidades.ts`) com o mesmo `slug`
- **Equipe (página Sobre):** `src/pages/sobre.astro`

## Publicação

Cada push na `main` dispara o workflow `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages
(domínio definido em `public/CNAME`: `nucleoaffeto.com`).
