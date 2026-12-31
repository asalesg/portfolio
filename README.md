# Portfólio de André Sales

Site pessoal em português (PT-BR), publicado em **https://asalesg.vercel.app**.

| Rota | Conteúdo |
| :--- | :--- |
| `/` | Apresentação, cases de IA e arquitetura, experiência, stack e contato. Tem tema claro e escuro. |
| `/alem-do-codigo` | O lado pessoal: gatos, memorial da Léia, viagens, games, o jogo autoral, animes, filmes e vitrola. Tem três atmosferas: Santuário, Madrugada Gamer e Noite de Festival. |

## Tecnologias

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 3, Motion, GSAP (ScrollTrigger) e lucide-react.
As duas páginas são estáticas: não há backend, banco de dados nem variável de ambiente obrigatória.

## Como rodar

```bash
npm install
npm run dev
```

O site abre em http://localhost:3000.

| Comando | O que faz |
| :--- | :--- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run typecheck` | Verificação de tipos |
| `npm run build` | Build de produção, que também verifica os tipos |
| `npm start` | Serve o build de produção localmente |

O projeto não tem testes automatizados. Antes de publicar, rode o build e confira as duas páginas no navegador.

## Publicação

Todo push na branch `main` publica o site automaticamente na Vercel.

## Onde editar

| Para mudar | Arquivo |
| :--- | :--- |
| Textos, experiência, cases e contatos da home | `src/data/profile.ts` |
| Endereço do site e imagem de prévia ao compartilhar (SEO) | `src/data/profile.ts` (`SITE_URL`, `SHARE_IMAGE`) |
| Sitemap e robots.txt | `src/app/sitemap.ts` e `src/app/robots.ts` |
| Textos, fotos e listas de "Além do código" | `src/data/beyondCode.ts` |
| Cores do tema claro e escuro | `src/app/globals.css` |
| Cores das três atmosferas | `src/app/alem-do-codigo/beyond.css` |
| Currículo em PDF | `public/download/andre-sales-curriculo.pdf` |

```text
src/
  app/                  páginas, layout e estilos globais
  components/           componentes da home e useModal (comportamento dos diálogos)
  components/beyond/    uma seção de "Além do código" por arquivo
  data/                 conteúdo do site
public/imagens/         fotos, pôsteres, miniaturas e imagens do jogo
```

### Seções de "Além do código"

A ordem das seções fica em `BeyondPageClient.tsx`.

| Seção | Componente |
| :--- | :--- |
| Abertura | `BeyondHero` |
| Santuário felino | `CatSanctuary` |
| Memorial da Léia e tatuagem | `LeiaMemorial` |
| Viagens, comida e arte | `TravelFoodDeck` |
| Relíquias gamer | `GamerVault` |
| Jornada dos Gatinhos | `MyGameShowcase` |
| Animes, filmes e YouTube | `StreamingShelf` |
| Vitrola e festivais | `VinylTurntable` |

O jogo tem projeto próprio e está em https://jogogatinhos.vercel.app/. Aqui ficam só a apresentação e o link.

## Cuidados ao alterar

- **Fotos novas** dos gatos e das viagens precisam de uma miniatura com o mesmo nome em `public/imagens/alem-do-codigo/thumbs/`.
- **Cor com transparência:** no Tailwind 3, `bg-[var(--cor)]/80` não gera CSS nenhum. Use `bg-[color-mix(in_srgb,var(--cor)_80%,transparent)]`.
- **Texto sobre a cor de destaque da home:** use `--color-on-accent`, porque o destaque é escuro no tema claro e claro no escuro.
- **Motion e transform:** o Motion substitui o `transform` do elemento. Classes como `-translate-x-1/2` deixam de valer nele; passe `x: '-50%'` no `style`.
- **GSAP e Motion** não devem animar o mesmo elemento.
- **Diálogos** usam `useModal`, que cuida de scroll, tecla Escape e foco.
- **Recortes com `clip-path`** também cortam bordas e sombras.

## Licença

Veja [LICENSE](./LICENSE).
