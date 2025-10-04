const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const RedisStore = require("rate-limit-redis").default; // <--- important
const Redis = require("ioredis");

const ideaRoutes = require("./routes/ideaRoutes");

const app = express();
app.use(cors());
app.use(express.json());

// Redis client for rate limiting
// Using a try-catch to handle Redis connection errors
let redisClient;
try {
  redisClient = new Redis("redis://localhost:6379");
} catch (error) {
  console.log("Redis connection error, using memory store instead:", error.message);
  redisClient = null;
}

// Rate limiting middleware
const limiter = rateLimit({
  store: redisClient ? new RedisStore({
    sendCommand: (...args) => redisClient.call(...args),
  }) : undefined,
  windowMs: 60 * 1000, // 1 minute
  max: 100, // Increased from 10 to 100
  message: "Too many requests, please try again later.",
});

app.use(limiter);

// Routes
app.use("/api/ideas", ideaRoutes);

// MongoDB connection
mongoose.connect("mongodb://mongo:27017/ideasDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error(err));

const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
