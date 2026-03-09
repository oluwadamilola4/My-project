exports.wordCounter = (req, res) => {
  const { text } = req.body;

  const words = text.trim().split(/\s+/).length;
  const characters = text.length;

  res.json({
    words,
    characters
  });
};