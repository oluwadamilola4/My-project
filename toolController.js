const Tool = require("../models/Tool");

exports.getAllTools = async (req, res) => {
  try {
    const tools = await Tool.find();
    res.json(tools);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.addTool = async (req, res) => {
  try {
    const newTool = new Tool(req.body);
    await newTool.save();
    res.json(newTool);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteTool = async (req, res) => {
  try {
    await Tool.findByIdAndDelete(req.params.id);
    res.json({ message: "Tool deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};