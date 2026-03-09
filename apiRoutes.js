const express = require("express");
const router = express.Router();
const { wordCounter } = require("../controllers/apiController");

router.post("/word-counter", wordCounter);

module.exports = router;