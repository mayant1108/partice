const { Search } = require("../models/schema");

const add = async (req, res) => {
  try {
    const { name, product } = req.body;

    const created = await Search.create({
      name,
      product,
    });

    return res.status(201).json(created);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to create record" });
  }
};

const get = async (req, res) => {
  try {
    const { id } = req.params;

    if (id) {
      const item = await Search.findById(id);
      if (!item) return res.status(404).json({ message: "Not found" });
      return res.json(item);
    }

    const all = await Search.find();
    return res.json(all);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to fetch records" });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, product } = req.body;

    const updated = await Search.findByIdAndUpdate(
      id,
      { name, product },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: "Not found" });
    return res.json(updated);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to update record" });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Search.findByIdAndDelete(id);

    if (!deleted) return res.status(404).json({ message: "Not found" });
    return res.json({ message: "Deleted", id });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to delete record" });
  }
};

const search = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.status(400).json({ message: "Query 'q' required" });

    const results = await Search.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { product: { $regex: q, $options: 'i' } }
      ]
    }).limit(4);

    return res.json(results);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Failed to search records" });
  }
};

module.exports = { add, get, update, remove, search };
