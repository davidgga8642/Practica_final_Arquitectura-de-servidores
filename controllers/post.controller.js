const { validationResult } = require("express-validator");
const Post = require("../models/Post");

exports.create = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, content, published } = req.body;
    const post = await Post.create({ title, content, published, author: req.user.id });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.list = async (req, res) => {
  try {
    const posts = await Post.find().populate("author","name email");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate("author","name email");
    if (!post) return res.status(404).json({ message: "No encontrado" });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: "ID inválido" });
  }
};

exports.update = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { title, content, published } = req.body;
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { $set: { title, content, published } },
      { new: true, runValidators: true }
    );
    if (!post) return res.status(404).json({ message: "No encontrado" });
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ message: "No encontrado" });
    res.status(204).send();
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};