const express = require("express");
const router = express.Router();
const {
  getAllTools,
  addTool,
  deleteTool
} = require("../controllers/toolController");

router.get("/", getAllTools);
router.post("/add", addTool);
router.delete("/:id", deleteTool);

module.exports = router;