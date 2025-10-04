const mongoose = require("mongoose");

const ideaSchema = new mongoose.Schema({
  text: { type: String, required: true, maxlength: 280 },
  upvotes: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model("Idea", ideaSchema);
