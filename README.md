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
├── i18n/                idiomas (ver "Idiomas" abaixo)
│   ├── routes.ts        idiomas e endereços de cada página nos 3 idiomas
│   ├── pt.ts            todos os textos em português (referência)
│   ├── en.ts / es.ts    os mesmos textos em inglês (EUA) e espanhol (Espanha)
│   └── index.ts         useTranslations(locale) + verificação de traduções no build
├── data/
│   ├── site.ts          dados que não mudam com o idioma: telefone, e-mail, endereço, imagens, ícones
│   └── schema.ts        dados estruturados (JSON-LD) no idioma da página
├── components/          Header (com as bandeiras), Footer, ContactSection, Gallery, ServiceCard, Flag, Icon, Img
├── layouts/Layout.astro <head> (SEO, hreflang, Open Graph, CSS/JS de /public) + estrutura comum
├── views/               conteúdo de cada página, igual para os 3 idiomas
│   └── HomeView, AboutView, ServicesView, ContactView, SpecialtyView
└── pages/
    ├── [...path].astro  rota única: gera todas as páginas × idiomas a partir de i18n/routes.ts
    └── 404.astro        página de erro (português, com links para inglês e espanhol)
```

Regra: as páginas e componentes não têm `<script>`, `<style>`, `style="..."` nem `onclick`/`onerror`.
Estilos vão em `public/css` (como classes) e comportamento em `public/js` (via atributos `data-*`).
Uma página que precisa de CSS extra passa `styles={['/css/arquivo.css']}` para o `Layout`.
Única exceção: dados estruturados (`<script type="application/ld+json">`), que são JSON e não código —
ficam em `src/data/schema.ts` e são passados ao `Layout` via `jsonLd={[...]}`.

## Idiomas

O site tem três idiomas, com o i18n do Astro (`astro.config.mjs`):

| Idioma | Endereços | Exemplo |
|---|---|---|
| Português (padrão) | sem prefixo | `/sobre/`, `/especialidade/adi-r/` |
| Inglês (EUA) | `/en/` | `/en/about/`, `/en/specialty/adi-r/` |
| Espanhol (Espanha) | `/es/` | `/es/sobre-nosotros/`, `/es/especialidad/adi-r/` |

- As bandeiras no cabeçalho levam para a **mesma página** no outro idioma. Não há redirecionamento automático
  pelo idioma do navegador.
- Cada página informa aos buscadores as versões nos outros idiomas (`hreflang` no `<head>` e no sitemap).
- **Textos:** `src/i18n/pt.ts`, `en.ts` e `es.ts` têm exatamente a mesma estrutura. Se faltar uma chave ou um item
  de lista em algum idioma, o build para e mostra o que falta.
- **Endereços:** `src/i18n/routes.ts`. Mudar um endereço publicado faz o Google perder o histórico daquela página.

### Tarefas comuns

- **Mudar telefone, e-mail ou endereço:** `src/data/site.ts`
- **Editar um texto:** procure-o em `src/i18n/pt.ts` e altere a mesma chave em `en.ts` e `es.ts`
- **Adicionar uma especialidade:**
  1. `src/i18n/routes.ts`: a chave em `SPECIALTY_KEYS` e os endereços nos 3 idiomas em `SPECIALTY_SLUGS`
  2. `src/data/site.ts`: entrada em `SERVICES` (ícone) e em `SPECIALTY_ICONS` (emojis)
  3. `src/i18n/pt.ts`, `en.ts`, `es.ts`: os textos em `specialties`
  4. `public/css/especialidade.css`: a imagem de fundo `.svc-bg-<chave>`
- **Equipe (página Sobre):** textos em `about.team` (`src/i18n/*.ts`), fotos em `TEAM_PHOTOS` (`src/data/site.ts`)
- **Verificar no Google Search Console:** cole o código em `googleSiteVerification` (`src/data/site.ts`), ou verifique pelo Google Tag Manager

## App instalável (PWA) e modo offline

O site pode ser instalado como app no celular e no computador:

| Aparelho | Como instalar |
|---|---|
| Android (Chrome) | aviso "Adicionar à tela inicial" ou menu ⋮ → **Instalar app** |
| Computador (Chrome/Edge) | ícone de instalar na barra de endereço |
| iPhone/iPad (Safari) | Compartilhar → **Adicionar à Tela de Início** |

- **`public/site.webmanifest`**: nome, cores, ícones (`icon-*.png` redondos e `icon-maskable-*.png` com margem
  para o Android recortar) e as telas mostradas na instalação (`public/img/app/`).
- **`public/sw.js`** (service worker): páginas, CSS e JS sempre vêm da internet quando há conexão; a cópia guardada
  só é usada offline. Sem internet, páginas já visitadas abrem normalmente e as demais mostram a página
  "sem conexão" no idioma do endereço (`/offline/`, `/en/offline/`, `/es/offline/`, fora do Google e do sitemap).
- **Ao mudar a lista `PRECACHE_URLS` ou as páginas offline**, aumente `VERSION` em `public/sw.js`.
- CSS e JS são carregados com a versão do conteúdo no endereço (`style.css?v=…`, calculada no build por
  `src/utils/asset.ts`): ao mudar o arquivo, o navegador baixa a versão nova mesmo com cache. Não há nada a atualizar à mão.

## Publicação

Cada push na `main` dispara o workflow `.github/workflows/deploy.yml`, que faz o build e publica no GitHub Pages
(domínio definido em `public/CNAME`: `nucleoaffeto.com`).
