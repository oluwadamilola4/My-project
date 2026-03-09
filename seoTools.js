exports.keywordDensity = (text, keyword) => {

  const words = text.split(" ");
  const keywordCount = words.filter(w => w === keyword).length;

  return (keywordCount / words.length) * 100;

};