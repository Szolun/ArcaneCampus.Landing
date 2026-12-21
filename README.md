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

A página é desenhada como o prospecto impresso da academia: papel claro, tinta azul-escura e um único acento, o azul-petróleo dos painéis do jogo.

1. **Topo** — título, chamada da Steam e do Discord, captura real do campus (Fig. 1) e uma linha de dados rápidos (gênero, preço, lançamento, sistemas, idiomas, grupo)
2. **O jogo** — o que é o campus, o lema e o estado atual do desenvolvimento (o mesmo aviso da página da Steam)
3. **Classes** — catálogo das 10 classes em abas acessíveis (setas, Home/End), com foco, descrição e alternância feminino/masculino
4. **No campus** — seis capturas reais da Steam numeradas (Fig. 2–7), cada uma abre em tamanho maior
5. **Sistemas** — lista do que já existe no jogo e o calendário (diário → anual)
6. **Requisitos** — requisitos mínimos em abas (Windows, Linux), preço, idiomas e recursos Steam
7. **Dúvidas** — acordeão nativo com `<details>`
8. **Chamada final** (o único bloco escuro) e rodapé com Steam, Discord e a divulgação de IA da Steam

Imagens:

- `public/images/classes/<classe>-<f|m>-{480,900}.webp` — retratos 3:4 das 10 classes, exportados de `Assets/Creation/Refined/Redesign/class-N-{f,m}.png` do cliente (N = id da classe, na ordem de `CLASS_KEYS`)
- `public/images/campus/<nome>-{900,1600}.webp` — capturas da página da Steam
- `public/images/og-image.jpg` — recorte 1200×630 da captura do campus no inverno

Os textos das classes vêm de `Content/i18n/*.json` do cliente (`class.N.*` e `creation.editor.class.N.description`); Animage e Gelidar, que ainda não têm essas chaves, usam a descrição do servidor (`ClassSkillBook`).

## Design

| Token        | Valor     | Uso                                    |
| ------------ | --------- | -------------------------------------- |
| `paper`      | `#F4F0E7` | Fundo                                  |
| `sheet`      | `#FBF9F4` | Seções alternadas, moldura das capturas |
| `paper-deep` | `#EBE5D8` | Rodapé                                 |
| `ink`        | `#17202C` | Texto principal                        |
| `ink-soft`   | `#4E5663` | Texto secundário                       |
| `rule`       | `#D6CDBB` | Linhas                                 |
| `teal`       | `#1D5C63` | Único acento: botão principal e estados ativos |
| `night`      | `#121A22` | Bloco da chamada final                 |

- Tipografia: **Newsreader** (títulos), **IBM Plex Sans** (texto) e **IBM Plex Mono** (numeração e rótulos)
- Sem degradês, brilhos, vidro ou partículas: as imagens do jogo são o que tem cor
- Breakpoints mobile-first: 375 / 640 / 768 / 1024 / 1440
- Acessibilidade: skip link, foco visível, alvos de toque ≥ 44px, `aria-*` em menu, abas e idioma, contraste AA

## Internacionalização

Conteúdo em `src/i18n/content.ts` (PT-BR e EN, os mesmos idiomas suportados pelo jogo). O idioma é detectado pelo navegador e pode ser trocado no header; a escolha fica salva no `localStorage`.

## Créditos

Arte e informações do jogo © Szolun, extraídas da página oficial na Steam. Steam é marca registrada da Valve Corporation.
