# GOBÊ Confeitaria — Landing page

Site institucional e cardápio digital da GOBÊ Confeitaria, com pedidos direto pelo WhatsApp.

Feito com **React + Vite**, **Tailwind CSS** e **Lucide React**. Há também um servidor **Node.js** opcional, sem dependências, para servir a versão final.

---

## Como rodar no seu computador

**Pré-requisito:** Node.js 18 ou superior ([nodejs.org](https://nodejs.org)).

1. Descompacte a pasta e abra-a no VS Code.
2. Abra o terminal do VS Code (menu **Terminal → Novo Terminal**).
3. Instale as dependências (só na primeira vez):

   ```bash
   npm install
   ```

4. Inicie o modo de desenvolvimento:

   ```bash
   npm run dev
   ```

5. Abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).
   Toda alteração salva aparece na hora no navegador.

### Gerar a versão final (para publicar)

```bash
npm run build      # cria a pasta /dist, pronta para hospedagem
npm run preview    # confere a versão final localmente
npm start          # (opcional) serve a pasta /dist com o servidor Node em http://localhost:3000
```

Para publicar na **Vercel** ou na **Netlify**: comando de build `npm run build`, pasta de saída `dist`.

---

## Onde alterar cada coisa

| O que mudar | Arquivo |
| --- | --- |
| Produtos, preços, descrições e fotos do cardápio | `src/data/produtos.js` |
| WhatsApp, Instagram, horário de atendimento, aviso de antecedência e frase da marca | `src/config/site.js` |
| Mensagem automática enviada por produto | `src/utils/whatsapp.js` |
| Cores e fontes | `tailwind.config.js` e `index.html` |
| Logo | `src/components/ui/Logo.jsx` |

### Trocar as fotos

Todas as imagens ficam em **`public/images`**.

Para trocar, salve sua foto **com o mesmo nome**, por cima da antiga:

| Arquivo | Onde aparece | Tamanho ideal |
| --- | --- | --- |
| `brownie.jpg` | Cardápio · Brownie | 1000 × 1000 px (quadrada) |
| `recheadissimo.jpg` | Cardápio · Recheadíssimo | 1000 × 1000 px (quadrada) |
| `nutella.jpg` | Cardápio · Nutella | 1000 × 1000 px (quadrada) |
| `branco-kinder-bueno.jpg` | Cardápio · Branco & Kinder Bueno | 1000 × 1000 px (quadrada) |

**Dicas de fotografia:** luz natural lateral (perto de uma janela), fundo neutro em tons de madeira, bege ou marrom, o doce centralizado e preenchendo boa parte do quadro. Exporte em JPG com qualidade em torno de 80% e no máximo uns 400 KB por foto, para o site continuar rápido no celular.

### Aviso antes do WhatsApp

Todo botão de pedido mostra primeiro um aviso com o horário de atendimento e o aviso de antecedência (sem pronta entrega, pedido com 1 dia de antecedência) (`src/components/layout/AvisoPedido.jsx`). Os textos vêm de `horario` e `antecedencia`, em `src/config/site.js`.

### Adicionar um produto novo

Em `src/data/produtos.js`, copie um bloco de produto dentro da categoria desejada e altere `id`, `nome`, `preco` (use ponto: `9.9`), `imagem` e `descricao`. Use `opcoes` para escolhas como sabores de recheio e `destaque` para selos como “Especial da casa”. O botão de WhatsApp com mensagem personalizada é criado automaticamente.

### Ativar o Instagram

Em `src/config/site.js`, preencha:

```js
instagram: 'https://www.instagram.com/seuperfil',
instagramUsuario: '@seuperfil',
```

Enquanto estiver vazio, o site exibe “Instagram em breve”.

---

## Estrutura do projeto

```
gobe-confeitaria/
├── public/
│   ├── favicon.svg
│   └── images/              ← fotos do site
├── server/
│   └── index.js             ← servidor Node opcional
├── src/
│   ├── components/
│   │   ├── layout/          ← Header, Footer, botão flutuante do WhatsApp
│   │   ├── menu/            ← cartão de produto
│   │   ├── sections/        ← Hero, Faixa de qualidade, Cardápio, Sobre, Contato
│   │   └── ui/              ← Logo, ícone do WhatsApp, animação de entrada
│   ├── config/site.js
│   ├── data/                ← produtos
│   ├── utils/whatsapp.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── tailwind.config.js
```
