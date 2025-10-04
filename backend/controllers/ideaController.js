const Idea = require("../models/Idea");
const Redis = require("ioredis");
const redis = new Redis("redis://redis:6379");

// Helper function for error handling
const handleError = (res, err, statusCode = 500) => {
  console.error(`Error: ${err.message}`);
  return res.status(statusCode).json({ 
    error: err.message,
    success: false
  });
};

exports.getIdeas = async (req, res) => {
  try {
    // Try to get from cache first
    const cachedIdeas = await redis.get("ideas");
    if (cachedIdeas) {
      console.log("Serving ideas from cache");
      return res.json({
        success: true,
        data: JSON.parse(cachedIdeas),
        fromCache: true
      });
    }
    
    // Get from database if not in cache
    const ideas = await Idea.find().sort({ createdAt: -1 });
    
    // Cache the results
    await redis.set("ideas", JSON.stringify(ideas), "EX", 30); // cache for 30s
    
    res.json({
      success: true,
      data: ideas,
      fromCache: false
    });
  } catch (err) {
    handleError(res, err);
  }
};

exports.createIdea = async (req, res) => {
  try {
    // Validate input
    if (!req.body.text || req.body.text.trim() === '') {
      return res.status(400).json({ 
        success: false,
        error: "Idea text is required" 
      });
    }
    
    if (req.body.text.length > 280) {
      return res.status(400).json({ 
        success: false,
        error: "Idea text must be 280 characters or less" 
      });
    }
    
    // Create and save the idea
    const idea = new Idea({ text: req.body.text.trim() });
    await idea.save();
    
    // Invalidate cache
    await redis.del("ideas");
    
    res.status(201).json({
      success: true,
      data: idea,
      message: "Idea created successfully"
    });
  } catch (err) {
    handleError(res, err, 400);
  }
};

exports.upvoteIdea = async (req, res) => {
  try {
    // Find and update in one operation for better performance
    const idea = await Idea.findByIdAndUpdate(
      req.params.id,
      { $inc: { upvotes: 1 } },
      { new: true, runValidators: true }
    );
    
    if (!idea) {
      return res.status(404).json({ 
        success: false,
        error: "Idea not found" 
      });
    }
    
    // Invalidate cache
    await redis.del("ideas");
    
    res.json({
      success: true,
      data: idea,
      message: "Upvote successful"
    });
  } catch (err) {
    handleError(res, err, 400);
  }
};

// New endpoint to get a single idea
exports.getIdea = async (req, res) => {
  try {
    const idea = await Idea.findById(req.params.id);
    
    if (!idea) {
      return res.status(404).json({ 
        success: false,
        error: "Idea not found" 
      });
    }
    
    res.json({
      success: true,
      data: idea
    });
  } catch (err) {
    handleError(res, err);
  }
};
