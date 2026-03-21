const AddressService = require('../services/AddressService');
const ViaCepService = require('../services/ViaCepService');

class AddressController {
  async fetchByCep(req, res) {
    try {
      const { cep } = req.params;
      const addressData = await ViaCepService.getAddressByCep(cep);
      return res.json(addressData);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async index(req, res) {
    try {
      const addresses = await AddressService.getAll();
      return res.json(addresses);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async show(req, res) {
    try {
      const { id } = req.params;
      const address = await AddressService.getById(id);
      if (!address) {
        return res.status(404).json({ error: 'Address not found' });
      }
      return res.json(address);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }

  async store(req, res) {
    try {
      const address = await AddressService.create(req.body);
      return res.status(201).json(address);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const address = await AddressService.update(id, req.body);
      if (!address) {
        return res.status(404).json({ error: 'Address not found' });
      }
      return res.json(address);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await AddressService.delete(id);
      if (!deleted) {
        return res.status(404).json({ error: 'Address not found' });
      }
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new AddressController();
