import { MotorcycleModel } from "../models/motorcycleModel.js";

export const MotorcycleController = {
  async getAll(req, res) {
    try {
      const data = await MotorcycleModel.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async create(req, res) {
    try {
      const data = await MotorcycleModel.create(req.body);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async createWithImage(req, res) {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "File gambar harus disertakan" });
      }
      
      const data = await MotorcycleModel.createWithImage(req.body, req.file);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const { id } = req.params;
      const data = await MotorcycleModel.update(id, req.body);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async updateWithImage(req, res) {
    try {
      const { id } = req.params;
      
      if (!req.file) {
        return res.status(400).json({ error: "File gambar harus disertakan" });
      }
      
      const data = await MotorcycleModel.updateWithImage(id, req.body, req.file);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await MotorcycleModel.remove(id);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};