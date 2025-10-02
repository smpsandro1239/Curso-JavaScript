# Lição 8.1: O Problema do Ficheiro Único

!Esparguete

Até agora, todos os nossos projetos, como o "Tap the Bifana" ou o "Widget de Meteorologia", viveram num único ficheiro `script.js`. Para estes projetos pequenos, é aceitável.

Mas imagina que a nossa aplicação cresce. O nosso widget de meteorologia agora também tem de mostrar a previsão de 5 dias, gráficos de marés e notícias sobre o tempo. O nosso ficheiro `script.js` passaria de 50 para 5000 linhas de código.

A isto chama-se "código esparguete" (*spaghetti code*). Um emaranhado de código onde tudo está misturado.

**Analogia:** É a diferença entre teres um único tacho gigante com todos os ingredientes da semana misturados (impossível de gerir) e teres a tua comida organizada em *tupperwares* separados (o *meal-prep*).

## Os Problemas do Ficheiro Único

1.  **Navegação Difícil:** Encontrar uma função específica num ficheiro com milhares de linhas é um pesadelo. É como procurar uma meia específica numa gaveta cheia de roupa por arrumar.

2.  **Conflitos de Nomes (Scope Global):** Se todo o código está no mesmo "espaço", é muito fácil duas funções ou variáveis terem o mesmo nome por acidente, causando bugs difíceis de detetar.
    ```javascript
    // No topo do ficheiro
    const data = buscarPrevisao();

    // 2000 linhas depois, noutra parte da aplicação...
    const data = buscarNoticias(); // Ups! Acabámos de sobreescrever a variável 'data' original.
    ```

3.  **Reutilização Impossível:** E se quisesses usar a tua função `buscarPrevisao` noutro projeto? Terias de a copiar e colar. E se depois encontrasses um bug nela? Terias de o corrigir em todos os sítios onde a copiaste. Não é sustentável.

4.  **Colaboração Complicada:** Se duas pessoas precisarem de trabalhar no mesmo ficheiro `script.js` ao mesmo tempo, os conflitos no Git tornam-se muito mais prováveis e difíceis de resolver.

## A Solução: Módulos

A solução para todos estes problemas é a **modularização**. A ideia é simples:

> Dividir o nosso código em ficheiros mais pequenos e focados, chamados **módulos**. Cada módulo tem uma responsabilidade única.

-   `api.js`: Teria a função `buscarPrevisao`.
-   `ui.js`: Teria a função `renderizarClima`.
-   `main.js`: O ficheiro principal que importa as funções dos outros módulos e as junta.

Cada módulo tem o seu próprio *scope*, por isso as variáveis de um não interferem com as do outro. Podemos escolher o que queremos "exportar" (tornar público) e o que fica privado.

Na próxima lição, vamos aprender a sintaxe moderna do JavaScript para fazer exatamente isto, usando as palavras-chave `export` e `import`.