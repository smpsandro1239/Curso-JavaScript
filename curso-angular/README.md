# Módulo 6: Routing: Navegação na App

![Mapa](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWw5a2N5c3JqY254b250b294c251b294c251b294c251b294/l41lHw24p23v5TzSE/giphy.gif)

Até agora, a nossa aplicação vive numa única "página" ou vista. Mas as aplicações reais têm múltiplas secções: uma página de início, uma página "Sobre", uma página de contacto, etc. Em **Single-Page Applications (SPAs)** como as que construímos com Angular, não recarregamos a página inteira para navegar. Em vez disso, trocamos dinamicamente os componentes que são mostrados. O sistema que gere isto é o **Router**.

**Analogia:** Pensa nas **apps do teu telemóvel**. Quando estás no Instagram e clicas no teu perfil, não fechas e reabres a app. A app simplesmente troca a vista do *feed* pela vista do teu perfil. O Router do Angular é o "gestor de navegação" do teu telemóvel, que sabe que ecrã mostrar para cada botão em que tocas.

---

## 🎯 Objetivos de Aprendizagem

No final deste módulo, serás capaz de:

- ✅ Configurar o `AppRoutingModule` para definir as rotas da tua aplicação.
- ✅ Usar a diretiva `<router-outlet>` para dizer ao Angular onde deve renderizar os componentes de cada rota.
- ✅ Criar links de navegação que não recarregam a página usando a diretiva `routerLink`.
- ✅ Criar componentes para representar diferentes "páginas" da tua aplicação.
- ✅ Passar parâmetros através do URL (ex: `/utilizadores/123`).

## 🛠️ Pré-requisitos

- Domínio de componentes e serviços (Módulos 1-5).

---

## 📚 Lições

1.  **Configurar o Router: O Mapa da Nossa App**
2.  **`<router-outlet>` e `routerLink`: O Palco e os Bilhetes**
3.  **Rotas com Parâmetros: Apanhar Dados do URL**

## 🏆 Projeto do Módulo

**Mini-Site com Navegação:** Vamos transformar a nossa aplicação numa mini-SPA com três páginas:

-   **Página de Início:** Que vai conter o nosso componente `Hero`.
-   **Página de Tarefas:** Que vai conter a nossa `TodoListComponent`.
-   **Página Sobre:** Uma página simples com informação sobre o projeto.

Criaremos uma barra de navegação fixa no topo (`HeaderComponent`) com links para navegar entre estas três páginas sem nunca recarregar o browser.

---

Vamos transformar a nossa aplicação de uma só divisão num apartamento com vários quartos!