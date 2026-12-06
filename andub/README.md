# Andub

Curadoria afetiva de filmes, séries e livros. Site estático (HTML, CSS e JavaScript puro) com três funções de servidor: a **Lina** (IA), o **feedback** e o **vento em Paraty**.

```
index.html          página única
styles.css          estilo
src/app.js          estado, motor de recomendação, telas e eventos
src/data/*.js       textos (4 idiomas), perguntas, acervos e premiações
api/lina.mjs        Lina: chama a API da Anthropic com a SUA chave (fica só no servidor)
api/feedback.mjs    recebe o feedback (por enquanto só registra nos logs)
api/wind.mjs        vento atual em Paraty (Open-Meteo)
tests/              testes rápidos (npm test)
CLAUDE.md           contexto para continuar o projeto no Claude Code
```

## 1. Rodar no seu computador

1. Instale o Node.js (versão 20 ou mais nova) e o Git.
2. Na pasta do projeto: `npm install -g vercel` e depois `vercel dev` (ele pede login na primeira vez).
3. Para a Lina funcionar, crie um arquivo `.env` copiando o `.env.example` e colocando a sua chave (passo 2).

Só para ver o visual, dá para abrir o `index.html` direto no navegador. Nesse modo a Lina, o feedback e o vento não funcionam.

## 2. Chave da Anthropic (Lina independente)

A Lina agora roda por fora do chat do Claude, então ela usa a **sua** conta na API da Anthropic, cobrada por uso.

1. Crie uma conta no Console da Anthropic e gere uma chave de API.
2. **Defina um limite de gasto mensal** no Console antes de publicar.
3. Guarde a chave como variável de ambiente `ANTHROPIC_API_KEY` (no `.env` local e no painel do host). Nunca coloque a chave no código, no GitHub nem em conversas.
4. O modelo padrão é `claude-haiku-5-5` (o mais econômico). Para trocar, defina `LINA_MODEL`.

O endpoint `/api/lina` é público. Há um limite simples por IP (em memória), que ajuda mas não substitui o controle do host. Fique de olho no consumo nos primeiros dias.

## 3. Publicar

1. Crie um repositório no GitHub e envie a pasta.
2. Crie conta na Vercel, importe o repositório e adicione as variáveis de ambiente do passo 2.
3. Faça o deploy. A Vercel dá um endereço provisório para testar.

Os passos exatos da Vercel mudam com o tempo; siga a documentação dela. As funções em `api/` usam o formato "Web Standard" (`export default { fetch }`) com arquivos `.mjs`.

## 4. Domínio próprio

1. Registre o domínio num registrador (para `.com.br`, o Registro.br; para outros finais, qualquer registrador).
2. No painel do projeto na Vercel, na parte de domínios, adicione o endereço e configure o DNS do jeito que o painel indicar.
3. Aguarde a propagação (de minutos a horas).

## 5. Antes de abrir ao público

- **Privacidade (LGPD):** o site pede nome e idade (inclusive de crianças de 5 a 11 anos), e o que a pessoa digita para a Lina vai para o seu servidor e para a Anthropic. Publique uma política de privacidade e avalie o consentimento dos responsáveis para crianças. O gênero informado e as respostas do questionário ficam só no navegador.
- **Dados de premiações:** Cannes, Oscar e Veneza 2026, Emmy, Globo de Ouro e Jabuti foram conferidos por busca. Os anos anteriores vieram de memória e precisam de conferência nas fontes oficiais. As classificações indicativas dos filmes são estimativas.
- **Vento:** os dados são do Open-Meteo, gratuito para uso não comercial e com atribuição. Se o site passar a ter monetização (Pix, membros), confira os termos.
- **Pix:** o QR code é um espaço reservado no rodapé. Falta a imagem.
- **Nome Andub:** o rodapé diz apenas que é um nome de origem tupi, sem explicação, por decisão do dono do projeto.

## 6. Continuar no Claude Code

Abra esta pasta no Claude Code (aba Code do app desktop ou pelo terminal). Ele lê o `CLAUDE.md` e já entende a estrutura, os formatos de dados e as decisões de produto.
