// 1. Importar o express
import express from 'express';

// 2. Criar a nossa aplicação express
const app = express();

// 3. Definir uma porta para o servidor
const PORT = 4000;

// 4. Definir a nossa primeira rota (endpoint)
// Quando alguém faz um pedido GET para o URL raiz ('/')...
app.get('/', (req, res) => {
  // ...nós respondemos com uma simples mensagem de texto.
  res.send('Olá, Mundo do Backend! O nosso servidor está a funcionar!');
});

// 5. Pôr o servidor a "ouvir" por pedidos na porta que definimos
app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});