const express = require("express");
const router = express.Router();
const { getIdeas, getIdea, createIdea, upvoteIdea } = require("../controllers/ideaController");

router.get("/", getIdeas);
router.get("/:id", getIdea);
router.post("/", createIdea);
router.post("/:id/upvote", upvoteIdea);

module.exports = router;
