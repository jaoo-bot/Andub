# Andub: contexto para o Claude Code

Site de curadoria afetiva em 4 idiomas (pt padrão, en, fr, es) com 3 modos: Filmes, Séries e Livros. O visitante responde um questionário e recebe indicações; também pode conversar com a Lina (IA). Dono do projeto: João. Amador de cinema, não profissional (o site diz isso).

## Estrutura e execução
- Estático: `index.html` + `styles.css` + `src/app.js` + `src/data/*.js` (scripts clássicos com `defer`, compartilham escopo global; a ordem em `index.html` importa).
- Funções de servidor em `api/*.mjs` (formato Web Standard da Vercel). Rodar: `vercel dev`. Testes: `npm test`.
- Variáveis: `ANTHROPIC_API_KEY`, `LINA_MODEL` (padrão `claude-haiku-5-5`). Nunca expor a chave no front-end.

## Formatos de dados
- Textos: string `"pt|en|fr|es"` (nunca usar `|` dentro do texto). Função `x(s)` escolhe pelo idioma `L`; `f(s,{k:v})` troca `{k}`. Chaves por modo: sufixo `S` (séries) e `B` (livros), lidas por `xk("chave")` (ex.: `kickS`, `kickB`).
- Acervo: `[título, ano, direção/criação/autoria, idade, "tags separadas por espaço", prêmio]`. Catálogos: `F` (filmes), `SE` (séries), `BK` (livros); `cat()` devolve o do modo atual.
- Tags de sentimento: tri ans apx cor sau rai sol per fel; intenção: pes (abraçar) e lev (virar a chave); fase: cre fim rec rot amb; estilo: lir ind col rua vis arq lit pop mod sur; ritmo: len rit; infantil: adv ani mag ami mus; `qr` marca temática LGBTQIA+ (usada só no filtro do Acervo); códigos de país: br es fr uk us pt nd tr mx ar cl ir kr la jp ru xx. Rótulos em `Z`.
- Perguntas (`Q`): `w` peso, `m` máximo de escolhas, `c:[perguntaAnterior,opção]` aparece só se aquela opção foi marcada, `d:1` pergunta de diretores/criadores/autores (+5 por nome que aparece na autoria), `k:1` perguntas infantis (idade abaixo de 12), `ts`/`tb`/`os`/`ob` textos e opções alternativos para séries e livros.
- Premiações: linhas `"ano;item1;detalhe1;item2;detalhe2;item3;detalhe3"` em `C` (Cannes), `O` (Oscar), `V` (Veneza), `EM` (Emmy), `GL` (Globo de Ouro), `JB` (Jabuti), renderizadas por `aw()`.
- Pontuação: soma dos pesos das tags marcadas + 5 por criador escolhido + 0,5 se o título tem prêmio; filtra por `idade do título <= idade da pessoa`. Filme do dia (`dia()`): signo solar da data + fase da lua.

## Decisões de produto (não reverter sem perguntar)
- Sem emojis em nenhum lugar. Modo claro por padrão, com chave claro/escuro. Idioma inicial: português.
- Estética: minimalista, editorial (Newsreader + Inter), hairlines, um único vermelho de acento.
- Nome do site: Andub ("é um nome de origem tupi", sem explicação). "1000 sentimentos 1 filme/série/livro" é só o nome do questionário.
- Sem perguntas sobre sexualidade. O gênero do perfil não entra na pontuação.
- Rodapé discreto: redes (Instagram @joaogarciacouto, Letterboxd @texugo123, TikTok @joaogarciacouto), espaço do QR Pix, "todos os direitos reservados". Aba Membros: "em breve".
- Cada página de premiação termina com o site oficial e a nota de direitos da premiação.
- Easter eggs de arquitetura: digitar "lina", "niemeyer" ou "brasilia", ou clicar 5 vezes no © do rodapé.

## Pendências conhecidas
1. Conferir nas fontes oficiais as premiações anteriores a 2020 (Oscar, Veneza, Emmy, Globo, Jabuti) e as indicações de idade; o Jabuti "Livro do Ano" só está confirmado em 2021, 2022 e 2024 a 2026.
2. Feedback só vai para os logs; ligar a um armazenamento. Limite de uso da Lina é em memória; trocar por limite real do host.
3. Notas do Letterboxd, MUBI, IMDb, Goodreads e Skoob são só links de busca; críticas (NYT, Guardian) também. Curar links diretos, se possível.
4. Código morto para limpar: função `cy` em `src/app.js`, chave `wlive` em `ui.js`, rótulo `qr` em `Z`.
5. Dividir `src/app.js` em módulos e ampliar os testes.
6. Sistema de membros e QR Pix ainda são espaços reservados.
7. Política de privacidade (LGPD), incluindo menores de 12 anos.
