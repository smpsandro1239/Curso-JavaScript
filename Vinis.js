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
const VinisModel = mongoose.model('Vinis', vinilSchema);

export default VinisModel;