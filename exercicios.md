# Módulo 8: Exercícios Práticos – Projeto Galeria de Sneakers

Vamos aplicar os teus conhecimentos de `HttpClient` e `Observables` para construir uma galeria de *sneakers* que vai buscar dados a uma API.

---

## 🥉 Exercício Nível Bronze: Configurar o Serviço

**O Problema:** Precisamos de configurar a nossa aplicação para poder fazer pedidos HTTP e criar o serviço que será responsável por essa comunicação.

**A tua Missão:**

1.  No `app.module.ts`, importa e adiciona o `HttpClientModule` ao array `imports`.
2.  Gera um novo serviço: `ng g s services/sneaker`.
3.  No `sneaker.service.ts`:
    *   Importa e injeta o `HttpClient` no `constructor`.
    *   Define uma propriedade `private apiUrl` com o valor `'https://jsonplaceholder.typicode.com/posts'`.
    *   Cria um método `getSneakers()` que retorna o resultado de `this.http.get(this.apiUrl)`.

---

## 🥈 Exercício Nível Prata: Consumir e Mostrar os Dados

**O Problema:** Temos o serviço, mas precisamos de um componente que o use e mostre os dados na UI.

**A tua Missão:**

1.  Gera um novo componente: `ng g c sneaker-gallery`.
2.  No `sneaker-gallery.component.ts`:
    *   Importa o `SneakerService`.
    *   Injeta o serviço no `constructor`.
    *   Cria uma propriedade `sneakers` (um array) para guardar os dados e uma propriedade `isLoading = true`.
    *   No `ngOnInit`, chama o método `getSneakers()` do serviço e **subscreve** a ele.
    *   Dentro do `next` do `.subscribe()`, atribui os dados recebidos a `this.sneakers` e define `isLoading` para `false`.
3.  No `sneaker-gallery.component.html`:
    *   Usa `*ngIf` para mostrar uma mensagem "A carregar..." se `isLoading` for `true`.
    *   Usa `*ngIf` para mostrar a lista de *sneakers* apenas quando `isLoading` for `false`.
    *   Usa `*ngFor` para iterar sobre o array `sneakers` e mostrar o `title` de cada um.

---

## 🥇 Projeto Nível Ouro: Refatoração com `async` Pipe e Gestão de Erros

**O Problema:** O nosso componente está a gerir a subscrição manualmente. Vamos usar o `async` pipe para simplificar. Além disso, a nossa app não lida com falhas da API.

**A tua Missão:**

1.  **Refatorar para `async` Pipe:**
    *   No `sneaker-gallery.component.ts`, em vez de teres a propriedade `sneakers`, cria uma propriedade que guarda o próprio `Observable`: `sneakers$ = this.sneakerService.getSneakers();`. (A convenção é usar um `$` no final de nomes de variáveis que guardam `Observables`).
    *   Remove a lógica do `ngOnInit` e do `.subscribe()`.
    *   No `sneaker-gallery.component.html`, altera o teu `*ngFor` para usar o `async` pipe: `<div *ngFor="let sneaker of sneakers$ | async">`.
2.  **Gestão de Erros:**
    *   No `sneaker.service.ts`, usa o operador `pipe()` e o `catchError` no teu método `getSneakers()`.
    *   Cria um método `handleError` que faz `console.error` do erro e retorna um `Observable` de um array vazio (`of([])`).
    *   No `sneaker-gallery.component.html`, adiciona uma mensagem de erro que aparece se o `async` pipe devolver `null` ou se o array de *sneakers* estiver vazio após o carregamento.

Parabéns! Construíste uma aplicação que comunica com uma API de forma reativa, robusta e seguindo as melhores práticas do Angular.