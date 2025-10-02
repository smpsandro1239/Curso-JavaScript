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

// As rotas de Update e Delete seriam implementadas de forma semelhante

export default router;