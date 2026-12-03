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
public/                  arquivos servidos como estão — todo CSS e JS do site fica aqui
├── css/
│   ├── style.css        estilos de todas as páginas
│   └── especialidade.css estilos extras das páginas /especialidade/* (inclui o fundo de cada uma)
├── js/
│   ├── script.js        menu, animações, galeria, fallback de imagens
│   └── gtm.js           Google Tag Manager
├── img/                 clinica, convenios, equipe, fundos, logos
│                        (logos/simbolo-affeto.svg = símbolo do logo em vetor)
└── favicon.ico, favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png, site.webmanifest
                         ícones do site, gerados a partir do símbolo (no 16px só o coração, para ficar legível)
src/
├── data/
│   ├── site.ts          telefone, WhatsApp, e-mail, endereço, redes sociais, lista de especialidades, galeria
│   └── especialidades.ts conteúdo das páginas /especialidade/[slug]
├── components/          Header, Footer, ContactSection, Gallery, ServiceCard, Icon
├── layouts/Layout.astro <head> (SEO, Open Graph, CSS/JS de /public) + estrutura comum
└── pages/
    ├── index.astro      /
    ├── sobre.astro      /sobre
    ├── servicos.astro   /servicos
    ├── contato.astro    /contato
    └── especialidade/[slug].astro   /especialidade/<slug> (9 páginas geradas)
```

Regra: as páginas e componentes não têm `<script>`, `<style>`, `style="..."` nem `onclick`/`onerror`.
Estilos vão em `public/css` (como classes) e comportamento em `public/js` (via atributos `data-*`).
Uma página que precisa de CSS extra passa `styles={['/css/arquivo.css']}` para o `Layout`.
Única exceção: dados estruturados (`<script type="application/ld+json">`), que são JSON e não código —
ficam em `src/data/schema.ts` e são passados ao `Layout` via `jsonLd={[...]}`.

### Tarefas comuns

- **Mudar telefone, e-mail ou endereço:** `src/data/site.ts`
- **Editar o texto de uma especialidade:** `src/data/especialidades.ts`
- **Adicionar uma especialidade:** inclua-a em `SERVICES` (`site.ts`) e em `ESPECIALIDADES` (`especialidades.ts`) com o mesmo `slug`, e a imagem de fundo `.svc-bg-<slug>` em `public/css/especialidade.css`
- **Equipe (página Sobre):** `src/pages/sobre.astro`
- **Verificar no Google Search Console:** cole o código em `googleSiteVerification` (`src/data/site.ts`), ou verifique pelo Google Tag Manager

## Publicação

Cada push na `main` dispara o workflow `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages
(domínio definido em `public/CNAME`: `nucleoaffeto.com`).
