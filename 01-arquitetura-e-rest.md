# Lição 11.1: Arquitetura Cliente-Servidor & REST APIs

!Cliente e Servidor

Até agora, a nossa aplicação React é uma aplicação **cliente-side** (lado do cliente). Todo o código (HTML, CSS, JS) é descarregado e executado no browser do utilizador.

Para guardar dados de forma permanente, precisamos de um **servidor** (o nosso backend). Isto leva-nos à arquitetura mais comum da web: a **arquitetura cliente-servidor**.

**Analogia:** Pensa num restaurante.
-   **Cliente (Frontend):** És tu, sentado à mesa. A tua responsabilidade é ver o menu, fazer o pedido e comer a comida. Não sabes (nem precisas de saber) como a comida é feita. A tua aplicação React é o cliente.
-   **Servidor (Backend):** É a cozinha. A sua responsabilidade é receber pedidos, preparar os pratos (processar lógica de negócio) e ir à despensa (base de dados) buscar ingredientes. O nosso servidor Node.js/Express será a cozinha.
-   **API (A "Via de Comunicação"):** É o empregado de mesa. Ele pega no teu pedido, leva-o à cozinha e traz-te o prato de volta. Ele segue um conjunto de regras e um idioma que ambos entendem. A nossa REST API será o empregado.

## O que é uma REST API?

**REST** (Representational State Transfer) é um estilo de arquitetura, um conjunto de regras e boas práticas para construir APIs web. Uma API que segue estas regras é chamada de **RESTful API**. É o padrão da indústria.

As regras principais do REST são:

### 1. Tudo é um Recurso

A API expõe "recursos", que são como os "substantivos" da nossa aplicação. Cada recurso tem um URL único (um **endpoint**).
-   `/festivais`: Representa a coleção de todos os festivais.
-   `/festivais/123`: Representa um festival específico com o ID 123.
-   `/utilizadores`: Representa a coleção de utilizadores.

### 2. Usar os Verbos HTTP Corretos

Para interagir com estes recursos, usamos os "verbos" do protocolo HTTP. Eles mapeiam diretamente para as operações **CRUD** (Create, Read, Update, Delete).

| Verbo HTTP | Operação CRUD | Exemplo de Pedido e Significado                               |
| :--------- | :------------ | :------------------------------------------------------------- |
| `GET`      | **Read** (Ler)      | `GET /festivais` -> "Dá-me a lista de todos os festivais."     |
| `POST`     | **Create** (Criar)    | `POST /festivais` -> "Cria um novo festival com estes dados."  |
| `PUT`      | **Update** (Atualizar) | `PUT /festivais/123` -> "Substitui o festival 123 com estes novos dados." |
| `DELETE`   | **Delete** (Apagar)   | `DELETE /festivais/123` -> "Apaga o festival 123."             |

### 3. Comunicação Stateless (Sem Estado)

Cada pedido do cliente para o servidor deve conter toda a informação que o servidor precisa para o entender e processar. O servidor não guarda nenhuma informação sobre o cliente entre pedidos. Isto torna a API mais simples e escalável.

### 4. Usar JSON

Como já vimos, o JSON é o formato de dados padrão para enviar e receber informação numa REST API.

## O Fluxo Completo

1.  A nossa aplicação React (cliente) precisa da lista de festivais.
2.  Ela usa `fetch` para fazer um pedido `GET` para o endpoint `http://localhost:4000/api/festivais` no nosso servidor.
3.  O nosso servidor Express (o segurança) recebe o pedido.
4.  Ele vê que é um `GET` para `/api/festivais` e sabe que tem de ir buscar os dados.
5.  Ele pede os dados à base de dados MongoDB (a adega).
6.  A base de dados devolve os dados.
7.  O servidor formata os dados em JSON e envia-os de volta como resposta.
8.  A nossa aplicação React recebe a resposta, processa o JSON e usa `useState` para atualizar a UI e mostrar a lista de festivais.

Na próxima lição, vamos construir o passo 3: o nosso primeiro servidor com Express.