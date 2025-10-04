const mongoose = require("mongoose");
const Idea = require("./models/Idea");

mongoose.connect("mongodb://mongo:27017/ideasDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

setInterval(async () => {
  const count = await Idea.countDocuments();
  console.log(`[Worker] Total ideas: ${count}`);
}, 60000);