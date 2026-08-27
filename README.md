# MOVE Creative — Catálogo de veículos

Site estático (HTML/CSS/JS puro, sem build) pronto para publicar na Vercel.

## Estrutura

```
index.html          → catálogo (página pública)
admin.html           → painel administrativo (protegido por senha)
assets/style.css      → estilos compartilhados
assets/cars-data.js  → catálogo padrão, vendedores e helpers de dados
assets/site.js       → lógica da página pública (filtros, modal do WhatsApp)
assets/admin.js       → lógica do painel admin (login, adicionar/editar/remover)
assets/logo.png       → logo MOVE Creative
vercel.json          → permite abrir /admin sem precisar digitar ".html"
```

## Como publicar na Vercel

1. Crie um repositório no GitHub e suba esta pasta inteira (ou use o botão
   "Add New Project → Deploy" na Vercel e arraste a pasta).
2. Na Vercel, ao importar o projeto, **não é necessário configurar nada** —
   é um site estático puro, sem framework. Deixe "Build Command" e
   "Output Directory" em branco.
3. Clique em Deploy. Pronto — `seu-projeto.vercel.app` já funciona, e
   `seu-projeto.vercel.app/admin` abre o painel.

## Antes de publicar, ajuste 3 coisas

### 1. Números de WhatsApp dos vendedores
Abra `assets/cars-data.js` e edite o bloco `SELLERS`:

```js
const SELLERS = [
  { name: "Rodrigo", role: "Vendas — SUVs e picapes", phone: "5562999990001" },
  { name: "Alysson", role: "Vendas — Sedãs e hatches", phone: "5562999990002" },
  { name: "Eduardo", role: "Vendas — Elétricos e premium", phone: "5562999990003" },
];
```
Formato do telefone: código do país (55) + DDD + número, tudo junto,
sem espaços, traços ou "+". Ex.: (62) 99999-8888 → `"5562999998888"`.

### 2. Senha do painel admin
Abra `assets/admin.js` e troque a primeira linha:

```js
const ADMIN_PASSWORD = "goiania2026";
```

### 3. Catálogo inicial
O catálogo que já vem no site (18 veículos) está em `assets/cars-data.js`,
no array `SEED_CARS`. Você pode editar esses veículos direto no código
**ou** simplesmente usar o painel admin depois de publicado.

## Como funciona o painel admin

- Acesse `/admin`, digite a senha e você verá a lista de veículos.
- **Adicionar veículo**: abre um formulário com todos os campos (nome,
  marca, carroceria, câmbio, combustível, preço, condição, km, avaliação,
  distância, cor e status de estoque).
- **Editar**: clique no ícone de lápis em qualquer linha.
- **Remover**: clique no ícone de lixeira (pede confirmação).
- **Restaurar padrão**: volta o catálogo para os 18 veículos originais.

### ⚠️ Importante sobre onde os dados ficam salvos
Este painel guarda as alterações no **localStorage do navegador**
(armazenamento local do próprio navegador), não em um banco de dados.
Isso significa:

- As alterações feitas no admin aparecem no catálogo **no mesmo navegador**.
- Se você abrir o site em outro computador/celular, ou limpar os dados do
  navegador, essas alterações **não** aparecem lá — cada navegador tem sua
  própria cópia.
- É perfeito para testar e usar rapidamente sem precisar de um banco de
  dados, mas se você quiser que as alterações feitas no admin apareçam
  **para todos os visitantes do site**, o próximo passo é conectar um
  banco de dados (por exemplo Vercel Postgres, Supabase ou Firebase) —
  posso te ajudar a montar isso quando quiser evoluir o projeto.

## Segurança da senha do admin
A senha do painel é verificada no navegador (front-end), então é uma
proteção simples — suficiente para impedir acesso casual, mas não é o
mesmo nível de segurança de um login com backend. Para um site usado
apenas pela sua equipe, isso costuma ser suficiente. Se quiser um login
mais robusto (com usuários, backend e sessão real), também dá pra evoluir.
