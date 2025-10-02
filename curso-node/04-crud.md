# Lição 11.4: CRUD: Criar, Ler, Atualizar e Apagar Dados

!Cozinheiro

A nossa cozinha está montada e a adega está ligada. Agora, vamos definir as "receitas" (os nossos **Models**) e ensinar o nosso "segurança" (Express) a gerir os pedidos para cada prato (as **rotas CRUD**).

**CRUD** é um acrónimo para as quatro operações básicas de uma base de dados: **C**reate (Criar), **R**ead (Ler), **U**pdate (Atualizar) e **D**elete (Apagar).

## Passo 1: Definir a "Receita" com um Schema Mongoose

Antes de guardarmos "vinis digitais", precisamos de dizer ao Mongoose qual é a estrutura de um vinil. Fazemos isto com um **Schema**.

1.  Na pasta `my-festival-backend`, cria uma nova pasta `models`.
2.  Dentro de `models`, cria um ficheiro `Vinis.js`.

**`models/Vinis.js`**
```javascript
import mongoose from 'mongoose';

// O Schema é a planta do nosso documento.
const vinilSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: true // Este campo é obrigatório
  },
  artista: {
    type: String,
    required: true
  },
  ano: {
    type: Number,
    required: false // Este campo é opcional
  }
}, {
  // Adiciona automaticamente os campos 'createdAt' e 'updatedAt'
  timestamps: true 
});

// O Model é o nosso "construtor" de documentos, baseado no Schema.
// O Mongoose vai criar uma coleção chamada 'vinis' (plural e minúsculas) na base de dados.
const VinisModel = mongoose.model('Vinis', vinilSchema);

export default VinisModel;
```

## Passo 2: Organizar as Rotas com Express Router

Em vez de pormos todas as rotas no `server.js`, vamos organizá-las num ficheiro separado usando o `express.Router`.

1.  Na pasta `my-festival-backend`, cria uma nova pasta `routes`.
2.  Dentro de `routes`, cria um ficheiro `vinisRoutes.js`.

## Passo 3: Implementar as Rotas CRUD

Agora, vamos construir os nossos endpoints no `vinisRoutes.js`.

**`routes/vinisRoutes.js`**
```javascript
import express from 'express';
import VinisModel from '../models/Vinis.js';

const router = express.Router();

// --- ROTAS CRUD ---

// CREATE: Criar um novo vinil (POST /api/vinis)
router.post('/', async (req, res) => {
  try {
    const novoVinil = await VinisModel.create(req.body);
    res.status(201).json(novoVinil); // 201 = Created
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ: Obter todos os vinis (GET /api/vinis)
router.get('/', async (req, res) => {
  try {
    const vinis = await VinisModel.find(); // .find() sem argumentos devolve tudo
    res.status(200).json(vinis);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// READ: Obter um vinil específico (GET /api/vinis/:id)
router.get('/:id', async (req, res) => {
  try {
    const vinil = await VinisModel.findById(req.params.id);
    if (!vinil) {
      return res.status(404).json({ message: 'Vinil não encontrado' });
    }
    res.status(200).json(vinil);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ... (as rotas de Update e Delete seriam semelhantes)

export default router;
```

## Passo 4: Ligar Tudo no `server.js`

O nosso `server.js` agora só precisa de saber que existe um router para os vinis e como usá-lo.

**`server.js` (Atualizado)**
```javascript
// ... imports ...
import vinisRouter from './routes/vinisRoutes.js';

// ... conexão com a DB ...

// Middleware para o Express entender JSON no corpo dos pedidos
app.use(express.json());

// Usar o router para todas as rotas que começam com /api/vinis
app.use('/api/vinis', vinisRouter);

// ... app.get('/') e resto do código ...
```

### O que é `app.use(express.json())`?

Quando um cliente envia dados para criar um novo vinil (num pedido `POST`), ele envia esses dados em formato JSON no "corpo" (*body*) do pedido. Por defeito, o Express não sabe ler este corpo. Esta linha de código adiciona um *middleware* (um "tradutor") que analisa o JSON e o coloca no objeto `req.body`, para que possamos usá-lo facilmente nas nossas rotas.

## Testar a API

Como é que testamos uma rota `POST`? Não podemos usar o browser. Para isto, os developers usam ferramentas como o **Postman** ou a extensão **Thunder Client** para o VS Code. Elas permitem-te construir e enviar qualquer tipo de pedido HTTP para a tua API.

Na lição final, vamos fazer a nossa aplicação React comunicar com esta API que acabámos de construir.