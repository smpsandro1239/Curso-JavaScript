# Módulo 9: Componentes Avançados & Lifecycle Hooks

![Ciclo de Vida](https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbWw5a2N5c3JqY254b250b294c251b294c251b294c251b294/l41lHw24p23v5TzSE/giphy.gif)

Bem-vindo ao nível avançado de componentes! Já sabes construir e compor componentes, mas agora vamos aprender a controlar o seu **ciclo de vida** e a criar formas de comunicação mais sofisticadas entre eles.

**Analogia:** Pensa no ciclo de vida de um festival de música.
-   **Montagem (Criação):** Os palcos são montados, o som é testado. Em Angular, isto é o `constructor` e o `ngOnInit`.
-   **O Evento (Atualização):** As bandas tocam, o público reage, as luzes mudam. Em Angular, isto acontece quando as `props` (`@Input`) mudam (`ngOnChanges`).
-   **Desmontagem (Destruição):** No final, os palcos são desmontados e o equipamento é desligado. Em Angular, isto é o `ngOnDestroy`.

Vamos aprender a "ligar-nos" a cada uma destas fases para executar código no momento certo.

---

## 🎯 Objetivos de Aprendizagem

No final deste módulo, serás capaz de:

- ✅ Explicar o ciclo de vida de um componente Angular.
- ✅ Usar os *lifecycle hooks* mais importantes: `ngOnInit`, `ngOnChanges` e `ngOnDestroy`.
- ✅ Passar dados de um componente-pai para um filho de forma robusta usando o decorator `@Input()`.
- ✅ Emitir eventos de um componente-filho para um pai usando o decorator `@Output()` e o `EventEmitter`.
- ✅ Criar componentes mais flexíveis e reutilizáveis com projeção de conteúdo (`<ng-content>`).

## 🛠️ Pré-requisitos

- Domínio de todos os conceitos dos Módulos 1-8.

---

## 📚 Lições

1.  **O Ciclo de Vida de um Componente**
2.  **Comunicação Pai-Filho: `@Input()`**
3.  **Comunicação Filho-Pai: `@Output()`**
4.  **Projeção de Conteúdo: `<ng-content>`**

## 🏆 Projeto do Módulo

**Refatorar o `SneakerCard`:** Vamos transformar o nosso `SneakerCard` num componente verdadeiramente reutilizável e interativo.

-   Ele vai receber os dados do *sneaker* a mostrar através de uma propriedade `@Input()`.
-   Ele terá um botão "Adicionar ao Carrinho" que, quando clicado, vai emitir um evento para o componente-pai usando `@Output()`.
-   O componente-pai (`SneakerGallery`) será responsável por "ouvir" este evento e manter uma lista de itens no carrinho.

---

Vamos tornar os nossos componentes em verdadeiros profissionais de comunicação!