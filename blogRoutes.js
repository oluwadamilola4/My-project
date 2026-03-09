const express = require("express");
const router = express.Router();
const {
  getAllPosts,
  createPost
} = require("../controllers/blogController");

router.get("/", getAllPosts);
router.post("/create", createPost);

module.exports = router;