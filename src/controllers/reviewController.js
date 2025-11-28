import { ReviewModel } from "../models/reviewModel.js";

export const ReviewController = {
  async getAll(req, res) {
    try {
      const data = await ReviewModel.getAll();
      res.json(data);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  async create(req, res) {
    try {
      const data = await ReviewModel.create(req.body);
      res.status(201).json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async update(req, res) {
    try {
      const { id } = req.params;
      const data = await ReviewModel.update(id, req.body);
      res.json(data);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  async remove(req, res) {
    try {
      const { id } = req.params;
      const result = await ReviewModel.remove(id);
      res.json(result);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};