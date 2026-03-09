exports.countWords = (text) => {

  const words = text.trim().split(/\s+/).length;
  return words;

};