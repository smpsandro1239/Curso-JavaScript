# Lição 10.1: O "Porquê" do React: Pensar em Componentes

!Peças de Lego

Em JavaScript "puro" (Vanilla JS), quando queremos mudar algo na página, pensamos de forma **imperativa**: "vai buscar aquele `<div>`, depois muda o seu `textContent`, e a seguir adiciona-lhe a classe CSS 'ativo'". Damos ordens passo a passo.

O React introduz uma forma de pensar **declarativa**. Em vez de darmos ordens, nós simplesmente **declaramos** como a nossa interface se deve parecer com base nos dados atuais. Quando os dados mudam, o React trata de atualizar o DOM por nós da forma mais eficiente possível.

A base desta forma de pensar é o **Componente**.

## O que é um Componente?

Um componente é um pedaço de código independente e reutilizável que controla uma parte da nossa interface (UI). Ele combina a lógica (JavaScript) e a estrutura (HTML, ou JSX neste caso) num único sítio.

**Analogia:** Pensa na página principal do Instagram.
-   A barra de navegação no topo é um componente (`<Navbar />`).
-   Cada post no teu feed é um componente (`<Post />`).
-   Dentro de cada post, o cabeçalho com a foto de perfil e o nome é um componente (`<PostHeader />`).
-   A secção de comentários é outro componente (`<CommentSection />`).
-   Até o botão de "like" é um pequeno componente (`<LikeButton />`).

A página inteira é apenas um conjunto de componentes encaixados uns nos outros, como peças de Lego.

### Exemplo: Um Cartão de Perfil

Imagina que queremos criar este cartão de perfil:

```html
<!-- Em HTML tradicional -->
<div class="card">
  <img src="avatar.png" alt="Avatar do utilizador" class="avatar">
  <div class="user-info">
    <h2>Sandro Pereira</h2>
    <p>Developer em Portugal</p>
  </div>
  <button>Seguir</button>
</div>
```

Em React, em vez de pensarmos nisto como um bloco de HTML, nós "pensamos em componentes":

```jsx
// Em React (JSX)
function PerfilCard() {
  return (
    <div className="card">
      <Avatar imagem="avatar.png" />
      <InfoUtilizador nome="Sandro Pereira" bio="Developer em Portugal" />
      <BotaoSeguir />
    </div>
  );
}
```

Dividimos a UI em peças lógicas e reutilizáveis. Se amanhã precisarmos de um botão de "seguir" noutro sítio, não temos de copiar HTML e CSS; simplesmente reutilizamos o nosso componente `<BotaoSeguir />`.

## Vantagens de Pensar em Componentes

1.  **Reutilização:** Constróis um componente uma vez (ex: um seletor de datas) e usas em dezenas de sítios diferentes.
2.  **Isolamento:** Cada componente gere o seu próprio estado e lógica. Se o botão de "like" tiver um bug, sabes que o problema está isolado nesse componente, e não vai afetar a barra de navegação.
3.  **Composição:** Podes compor UIs complexas juntando componentes simples, tal como se constrói uma estrutura complexa de Lego a partir de peças básicas.

Esta mudança de paradigma é a razão pela qual frameworks como o React são tão poderosos para construir aplicações web grandes e complexas.

Na próxima lição, vamos deixar a teoria e pôr as mãos na massa: vamos configurar o nosso primeiro projeto React com a ferramenta Vite e ver como estes componentes ganham vida.