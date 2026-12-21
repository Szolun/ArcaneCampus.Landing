# Arcane Campus — Landing Page

Landing page de divulgação de **Arcane Campus**, MMORPG 2D free-to-play da Szolun que chega em breve à [Steam](https://store.steampowered.com/app/5399860/Arcane_Campus/).

## Stack

- [Vite](https://vite.dev) + [React 19](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) com design tokens via `@theme`
- [Lucide](https://lucide.dev) para ícones SVG
- Sem dependências de animação: reveal com `IntersectionObserver` + CSS, respeitando `prefers-reduced-motion`

## Rodando localmente

```bash
npm install
npm run dev
```

| Script              | Descrição                              |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento            |
| `npm run build`     | Typecheck + build de produção (`dist`) |
| `npm run preview`   | Serve o build de produção              |
| `npm run typecheck` | Apenas verificação de tipos            |

## Seções

A página tem a cara do jogo: o logo oficial, os cenários pintados, o botão azul e a moldura dourada da interface, sobre o azul-noite dos painéis.

1. **Topo** — a academia flutuante em tela cheia, o logo oficial, chamada da Steam e do Discord, e uma linha de dados rápidos
2. **Seu caminho começa aqui** — o que é o jogo, o estado atual do desenvolvimento e as capas dos dois trailers (abrem a página da Steam)
3. **Escolha sua classe** — como a seleção de personagem: o pátio de fundo, a fileira com o rosto das 10 classes (abas acessíveis), o retrato grande e o painel com foco, descrição e feminino/masculino
4. **Um dia no campus** — os seis clipes da descrição da Steam, em loop, sem som, carregados só quando aparecem na tela; com "reduzir movimento" ligado, ficam parados com um botão de play
5. **O que já existe no jogo** — os sistemas da versão atual e "Eventos durante todo o ano"
6. **Requisitos** — Windows e Linux em abas, preço, idiomas e recursos Steam
7. **Dúvidas** — acordeão nativo com `<details>`
8. **Encontre sua turma** — chamada final sobre a arte de fundo da página da Steam, e rodapé

Os títulos e o lema seguem os da página da Steam ("Seu caminho começa aqui", "Eventos durante todo o ano", "Encontre sua turma").

Arquivos:

- `public/images/ui/` — logo (`logo-{200,480,800}.webp`), botão (`button.png`) e moldura (`frame.png`) tirados de `Assets/Brand` e `Assets/Entry/Selection` do cliente
- `public/images/scenes/` — `academy` (`Assets/Entry/arcane-campus-background.png`), `courtyard` (`Assets/Entry/Selection/courtyard.png`) e `dusk` (fundo da página da Steam)
- `public/images/classes/<classe>-<f|m>-{480,900}.webp` e `<classe>-<f|m>-head.webp` — retratos e rostos das 10 classes, de `Assets/Creation/Refined/Redesign/class-N-{f,m}.png` (N = id da classe, na ordem de `CLASS_KEYS`). As classes 2, 5, 6, 7 e 8 passam antes pela cor de cabelo que o jogo aplica na hora (`Scripts/UI/ClassHairPalette.cs`); exportar o PNG cru deixa o cabelo com a cor errada
- `public/clips/<nome>.{webm,mp4}` — clipes da descrição da Steam (WebM VP9 para Chrome e Firefox, MP4 HEVC para Safari); `public/images/campus/` guarda as capturas usadas como imagem de espera
- Endereços de `public/images` e `public/clips` passam por `asset()` (`src/asset.ts`), que acrescenta `?v=` com o hash do arquivo. No HTML e no CSS isso é feito no build (`vite.config.ts`). Assim uma arte trocada com o mesmo nome aparece na hora, sem esperar o cache do navegador
- `public/images/trailers/` — capas dos trailers da Steam

Os textos das classes vêm de `Content/i18n/*.json` do cliente (`class.N.*` e `creation.editor.class.N.description`); Animage e Gelidar, que ainda não têm essas chaves, usam a descrição do servidor (`ClassSkillBook`).

## Design

| Token   | Valor     | Uso                                        |
| ------- | --------- | ------------------------------------------ |
| `abyss` | `#08112B` | Fundo                                      |
| `deep`  | `#0F1F4A` | Seções alternadas                          |
| `panel` | `#13285C` | Fundo das miniaturas e dos clipes          |
| `cloud` | `#EAF3FF` | Texto principal                            |
| `haze`  | `#A9BDE0` | Texto secundário                           |
| `sky`   | `#6FD3FF` | Foco da classe, links, contorno de foco    |
| `gilt`  | `#E9C574` | Rótulos, seleção e bordas (o ouro do logo) |

- Tipografia: **Marcellus** (títulos), **Nunito Sans** (texto) e **IBM Plex Mono** (rótulos)
- `btn-game` e `frame-game` usam a arte do próprio jogo via `border-image`; nada de partículas, brilho neon, vidro ou texto em degradê
- Breakpoints mobile-first: 375 / 640 / 768 / 1024 / 1440
- Acessibilidade: skip link, foco visível, alvos de toque ≥ 44px, `aria-*` em menu, abas e idioma, contraste AA, clipes respeitam `prefers-reduced-motion`

## Internacionalização

Conteúdo em `src/i18n/content.ts` (PT-BR e EN, os mesmos idiomas suportados pelo jogo). O idioma é detectado pelo navegador e pode ser trocado no header; a escolha fica salva no `localStorage`.

## Créditos

Arte e informações do jogo © Szolun, extraídas da página oficial na Steam. Steam é marca registrada da Valve Corporation.
