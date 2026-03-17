const mongoose = require("mongoose");

const searchSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  product: {
    type: String,
    required: true,
  },
});

const Search = mongoose.model("Search", searchSchema);

module.exports = { Search };
