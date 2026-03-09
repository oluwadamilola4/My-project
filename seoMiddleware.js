module.exports = (req, res, next) => {

  res.setHeader("X-Robots-Tag", "index, follow");

  next();

};