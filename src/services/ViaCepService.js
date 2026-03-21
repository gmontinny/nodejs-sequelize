const axios = require('axios');

class ViaCepService {
  async getAddressByCep(cep) {
    try {
      // Remover hífens ou caracteres não numéricos
      const cleanCep = cep.replace(/\D/g, '');
      
      if (cleanCep.length !== 8) {
        throw new Error('CEP inválido. Deve conter 8 dígitos.');
      }

      const response = await axios.get(`https://viacep.com.br/ws/${cleanCep}/json/`);
      
      if (response.data.erro) {
        throw new Error('CEP não encontrado.');
      }

      return response.data;
    } catch (error) {
      if (error.response) {
        throw new Error(`Erro na API ViaCEP: ${error.response.status}`);
      }
      throw error;
    }
  }
}

module.exports = new ViaCepService();
