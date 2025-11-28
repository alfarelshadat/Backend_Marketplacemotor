import { BrandModel } from "../models/brandModel.js";

export const BrandController = {
  async getAll(req, res) {
    try {
      const data = await BrandModel.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async create(req, res) {
    try {
      const data = await BrandModel.create(req.body);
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
      
      const data = await BrandModel.createWithImage(req.body, req.file);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const { id } = req.params;
      const data = await BrandModel.update(id, req.body);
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
      
      const data = await BrandModel.updateWithImage(id, req.body, req.file);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await BrandModel.remove(id);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};