# Changelog

## v1.2.0 — 2026-12-03

Site instalável como app (PWA), com modo offline, e bandeiras de idioma visíveis no celular.

### App instalável (PWA) e modo offline
- Manifesto completo (`display: standalone`, `start_url`, `scope`, `id`, descrição, telas de instalação) — o Chrome
  passa a oferecer "Instalar app"; no iPhone, "Adicionar à Tela de Início" abre sem a barra do Safari.
- Ícones separados: redondos (`icon-192/512.png`) e com margem para o Android (`icon-maskable-192/512.png`).
- Service worker (`public/sw.js`): internet primeiro para páginas, CSS e JS; imagens da cópia guardada com
  atualização em segundo plano; páginas visitadas funcionam sem internet.
- Página "sem conexão" nos três idiomas (`/offline/`, `/en/offline/`, `/es/offline/`), com botões para tentar de
  novo, ligar (funciona offline) e WhatsApp; fora do Google e do sitemap.

### Cabeçalho e cache
- Bandeiras de idioma fora do menu: no celular ficam visíveis na barra do topo, ao lado do botão do menu.
- Bandeiras com tamanho declarado no próprio SVG (24×16): não ficam mais gigantes quando o navegador usa um CSS
  antigo em cache (o servidor mantém CSS/JS em cache por até 4 horas).
- CSS e JS com a versão do conteúdo no endereço (`style.css?v=…`, calculada no build por `src/utils/asset.ts`):
  o navegador baixa a versão nova assim que o arquivo muda.

## v1.1.1 — 2026-12-02

Correções de validação HTML/CSS (W3C). Site em produção em https://nucleoaffeto.com.

### Corrigido
- Seletor de idioma: `role="group"` estava no `<li>` (um item de lista não pode ter outro papel); agora fica
  num `<div>` dentro do `<li>`.
- Ampliação da galeria: a imagem não tinha `src`; agora começa com a primeira foto (oculta até abrir, com
  carregamento preguiçoso).
- Página de Contato: o mapa estava num `<section>` sem título; agora é um `<div>`.
- CSS: removido `word-break: break-word` (em desuso e redundante) e trocado `clip` por `clip-path` em `.sr-only`.
- Removido o texto "Foto da clínica" dos dicionários, que deixou de ser usado.

### Validado
- **HTML (W3C Nu HTML Checker):** as 40 páginas geradas (13 páginas × 3 idiomas + 404) sem erros e sem avisos;
  páginas em produção conferidas pelo endereço também sem erros e sem avisos.
- **CSS (W3C CSS Validator):** `style.css` e `especialidade.css` sem erros. Avisos restantes são esperados:
  prefixos de navegador (`-webkit-font-smoothing`, `-webkit-backdrop-filter`) e variáveis CSS, que o validador
  não verifica.

## v1.1.0 — 2026-12-02

Site em três idiomas (português, inglês e espanhol) e páginas de especialidade mais limpas.

### Idiomas (i18n)
- Site em três idiomas com o i18n do Astro: português (padrão, sem prefixo), inglês dos EUA (`/en/`) e espanhol da
  Espanha (`/es/`), com endereços traduzidos (ex.: `/sobre/` ⇄ `/en/about/` ⇄ `/es/sobre-nosotros/`).
- Bandeiras do Brasil, EUA e Espanha no cabeçalho (SVG), levando para a mesma página no outro idioma.
- Textos centralizados em `src/i18n/` (pt, en, es); o build falha se faltar alguma tradução.
- Uma rota única (`src/pages/[...path].astro`) e componentes de página em `src/views/`: nenhuma página duplicada.
- SEO por idioma: `lang`, `hreflang` + `x-default`, Open Graph (`og:locale`), dados estruturados e imagem de
  compartilhamento traduzidos; sitemap com as versões de cada página.
- Telefone em formato internacional e mapa do Google no idioma da página nas versões em inglês e espanhol.
- Português continua com os mesmos endereços e textos (comparado página a página antes e depois).

### Páginas de especialidade
- Removida a caixa "Pronto para começar?" da lateral; "Outras especialidades" passa a ficar no topo da lateral.
- Removido o botão "Agendar consulta" do topo da página; o botão da faixa final passa a ser "Agendar consulta"
  (era "WhatsApp"), como nas demais páginas.
- Ícones de linha na cor do site no lugar dos emojis: ícone do topo, etapas de cada especialidade e lista
  "Outras especialidades" (11 ícones novos em `src/components/Icon.astro`).

## v1.0.0 — 2026-12-02

Primeira versão do site do Núcleo Affeto em Astro, substituindo o site estático/PHP anterior.
Publicado em https://nucleoaffeto.com via GitHub Pages.

### Migração para Astro
- Páginas: Início, A clínica (`/sobre/`), Especialidades (`/servicos/`), Contato e 9 páginas
  `/especialidade/<slug>/` geradas a partir de `src/data/especialidades.ts` (antes montadas por JavaScript
  no navegador; agora o conteúdo já vem no HTML, indexável pelos buscadores).
- Componentes reutilizáveis (Header, Footer, ContactSection, Gallery, ServiceCard, Icon, Img) e dados
  centralizados em `src/data/site.ts` (telefone, e-mail, endereço, especialidades, galeria).
- Todo CSS e JS em `public/` (`css/style.css`, `css/especialidade.css`, `js/script.js`, `js/gtm.js`);
  páginas sem `<script>`, `<style>`, `style=""` ou `onclick`/`onerror` (exceto JSON-LD).
- Página 404 própria, com o visual do site (fora do Google e do sitemap).

### Contato
- Formulário de contato removido: todo contato é pelo WhatsApp.
- Botão flutuante do WhatsApp removido.
- E-mail e telefone como links (`mailto:`/`tel:`) na seção "Vamos conversar?" e no rodapé, sem mudar o visual;
  bloco de contato dentro de `<address>`.
- Removido o e-mail neuropsicologathaismendes@nucleoaffeto.com.br; e-mail único: contato@nucleoaffeto.com.br.

### SEO e indexação
- Dados estruturados JSON-LD: `MedicalClinic` na home e `BreadcrumbList` nas especialidades.
- Sitemap automático (`@astrojs/sitemap`), `robots.txt` e `llms.txt` (resumo do site para IAs).
- URLs canônicas com barra final (`trailingSlash: 'always'`), sem redirecionamentos internos.
- Imagem de compartilhamento 1200×630 e tags Open Graph/Twitter completas.
- Um único `<h1>` por página e hierarquia de títulos sem pulos.
- Verificação no Bing (meta tag e `BingSiteAuth.xml`); campo pronto para o Google Search Console.
- Google Tag Manager: container GTM-PBJKNGCH (carregado com `async`).

### Performance
- Imagens em WebP no tamanho em que aparecem: de 4,3 MB para 1,35 MB no total
  (home: 935 KB → 228 KB no carregamento inicial; Sobre: 1,3 MB → 147 KB).
- `width`/`height` em todas as imagens (sem "pulos" de layout) e carregamento preguiçoso fora do topo.
- Fontes do Google por `<link>` no `<head>` em vez de `@import`.

### Visual
- Favicon gerado a partir do símbolo do logo (ico, apple-touch-icon, ícones Android) e símbolo em vetor
  (`public/img/logos/simbolo-affeto.svg`).
- Ícones de linha na cor do site no lugar de emojis coloridos (cards de especialidades, página de Contato,
  destaques de "Quem somos").
- Logo da Mediservice ajustado ao tamanho dos demais convênios.
- Rodapé sem o crédito "Desenvolvido por DekMídia" e com o ano atual automático.

### Textos
- Correções: "Mediservice", "No/do Núcleo Affeto", endereço padronizado (5º andar, CEP), descrição da página de
  especialidades (removidos serviços não oferecidos), "De segunda a sexta-feira".
- Bios da equipe em primeira pessoa e sem repetições; texto alternativo das fotos com nome completo.
- Maiúscula só na primeira letra em botões, títulos e menus; botões de agendamento como "Agendar consulta".

### Infraestrutura
- Repositório github.com/nucleoaffeto/www (SHA-256) com deploy automático no GitHub Pages a cada push na `main`
  (workflow com `git clone`, pois `actions/checkout` não suporta repositórios SHA-256).
- Domínio nucleoaffeto.com (DNS na Cloudflare).
- Pastas de imagem padronizadas: `clinica`, `convenios`, `equipe`, `fundos`, `logos`, `compartilhamento`.
