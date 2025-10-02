# Lição 3.1: One-Way Binding (Da Lógica para a UI)

!Seta para a UI

O *One-Way Data Binding* (Ligação de Dados Unidirecional) significa que os dados fluem numa única direção: da classe do componente (`.ts`) para o seu template (`.html`). Se o valor da propriedade na classe mudar, a UI atualiza-se automaticamente. Mas se algo mudar na UI, isso não afeta a classe.

**Analogia:** É como o ecrã do teu telemóvel a mostrar a força do sinal da rede. A informação sobre o sinal vem de dentro do telemóvel e é mostrada no ecrã. Tu, como utilizador, não podes "tocar" no ícone do sinal para o alterar. A comunicação é só num sentido.

Existem duas formas principais de fazer isto.

## 1. Interpolação `{{ }}`

Já a conheces! A interpolação é usada para mostrar o valor de uma propriedade como **conteúdo de texto** dentro de uma tag HTML.

**`meu-componente.component.ts`**
```typescript
export class MeuComponenteComponent {
  nomeFestival = 'NOS Alive';
  bilhetesVendidos = 15000;
}
```

**`meu-componente.component.html`**
```html
<h2>{{ nomeFestival }}</h2>
<p>Já foram vendidos {{ bilhetesVendidos }} bilhetes!</p>

<!-- Podes usar expressões simples -->
<p>Próxima meta: {{ bilhetesVendidos + 5000 }} bilhetes.</p>
```

A interpolação é perfeita para renderizar texto. Mas e se quisermos alterar um atributo de uma tag HTML, como o `src` de uma imagem ou o estado `disabled` de um botão?

## 2. Property Binding `[ ]`

O *Property Binding* permite-nos ligar o valor de uma propriedade da nossa classe a uma **propriedade de um elemento HTML**. A sintaxe usa parênteses retos `[]` à volta do atributo HTML.

**Analogia:** A interpolação é como escrever texto num post-it. O *Property Binding* é como ligar um cabo de eletricidade a uma lâmpada para a acender ou apagar. Estás a controlar uma propriedade do objeto (a lâmpada), não apenas o texto escrito nela.

### Exemplo: Imagem Dinâmica e Botão Desativado

**`meu-componente.component.ts`**
```typescript
export class MeuComponenteComponent {
  urlLogoFestival = 'https://url-do-logo-do-nos-alive.png';
  compraDisponivel = false;
}
```

**`meu-componente.component.html`**
```html
<!-- Ligamos a propriedade 'urlLogoFestival' ao atributo 'src' da imagem -->
<img [src]="urlLogoFestival" alt="Logo do festival">

<!-- Ligamos a propriedade booleana 'compraDisponivel' ao atributo 'disabled' do botão.
     Se 'compraDisponivel' for false, o botão fica desativado. -->
<button [disabled]="!compraDisponivel">Comprar Bilhete</button>
```

### Interpolação vs. Property Binding

Poderias pensar em fazer `<img src="{{ urlLogoFestival }}">`. Embora isto funcione para alguns atributos como o `src`, é considerado uma má prática.

A regra é:
-   Usa **interpolação `{{ }}`** para renderizar **texto** dentro de um elemento.
-   Usa **Property Binding `[ ]`** para ligar dados a **propriedades/atributos** de um elemento, especialmente quando o valor não é uma string (como um booleano para `disabled`).

Na próxima lição, vamos ver o fluxo oposto: como é que a UI pode enviar informação para a nossa lógica, reagindo a eventos do utilizador.