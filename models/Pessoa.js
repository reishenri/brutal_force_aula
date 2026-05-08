const mongoose = require('mongoose');

const PessoaSchema = new mongoose.Schema({
  nome: String,
  idade: Number
});

module.exports = mongoose.model('Pessoa', PessoaSchema);