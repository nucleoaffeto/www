# Changelog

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
