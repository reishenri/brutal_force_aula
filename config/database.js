const mongoose = require('mongoose');

async function connectDatabase() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/bruteforce');
    console.log('MongoDB conectado.');
  } catch (error) {
    console.error('Erro ao conectar no MongoDB.', error.message);
  }
}

module.exports = connectDatabase;