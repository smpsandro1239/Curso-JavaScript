# Módulo 5: Exercícios Práticos – Refatorar a To-Do List

Vamos aplicar os teus conhecimentos sobre Serviços e Injeção de Dependências para refatorar a nossa aplicação de Lista de Tarefas, tornando-a mais robusta e organizada.

---

## 🥉 Exercício Nível Bronze: Consumir o Serviço

**O Problema:** O nosso `TodoListComponent` ainda tem a sua própria lista de tarefas. Vamos fazê-lo ir buscar os dados ao `TaskService`.

**A tua Missão:**

1.  Gera o `TaskService` com o comando `ng g s services/task`.
2.  Move o array `tarefas` do `TodoListComponent` para dentro do `TaskService` e torna-o `private`.
3.  No `TaskService`, cria um método público `getTarefas()` que retorna o array de tarefas.
4.  No `TodoListComponent`:
    *   Importa o `TaskService`.
    *   Injeta o serviço no `constructor`.
    *   Cria uma propriedade `tarefas` na classe, que começa como um array vazio.
    *   Usa o *lifecycle hook* `ngOnInit` para chamar `this.taskService.getTarefas()` e atribuir o resultado a `this.tarefas`.

O resultado visual deve ser o mesmo, mas agora os teus dados vêm de uma fonte centralizada!

---

## 🥈 Exercício Nível Prata: Delegar a Lógica

**O Problema:** Os métodos para adicionar e alterar tarefas ainda estão (ou estariam) no componente. Vamos movê-los para o serviço.

**A tua Missão:**

1.  No `TaskService`, cria os métodos públicos `adicionarTarefa(descricao: string)` e `toggleConcluida(tarefaId: number)`, movendo a lógica que tinhas no componente para aqui.
2.  No `TodoListComponent`, refatora os teus métodos `adicionarTarefa()` e `toggleConcluida()` para que eles agora simplesmente chamem os métodos correspondentes no `this.taskService`.
3.  Verifica se a aplicação continua a funcionar como esperado: podes adicionar tarefas e marcá-las como concluídas.

---

## 🥇 Projeto Nível Ouro: Partilhar o Serviço

**O Problema:** Queremos mostrar um contador de tarefas pendentes no nosso `HeaderComponent`, provando que o serviço pode ser partilhado.

**A tua Missão:**

1.  No `HeaderComponent` (`src/app/header/header.component.ts`):
    *   Importa e injeta o `TaskService` no `constructor`, tal como fizeste no `TodoListComponent`.
2.  Cria um método no `HeaderComponent` chamado `getTarefasPendentes()`.
    *   Este método deve chamar `this.taskService.getTarefas()`.
    *   Depois, deve usar o método `.filter()` do array para contar quantos items têm a propriedade `concluida` a `false`.
    *   O método deve retornar este número.
3.  No `header.component.html`, usa interpolação para mostrar o resultado do método.
    ```html
    <div class="contador-tarefas">
      <span>Tarefas Pendentes: {{ getTarefasPendentes() }}</span>
    </div>
    ```
4.  **Desafio Extra:** O contador no header não se atualiza quando adicionas uma nova tarefa. Porquê? (Isto é um problema que vamos resolver no futuro com ferramentas mais avançadas como RxJS). Por agora, o importante é que, ao recarregares a página, o contador esteja correto.

Parabéns! Refatoraste a tua aplicação para usar uma arquitetura de serviços profissional, separando as responsabilidades e criando uma fonte única da verdade para os teus dados.