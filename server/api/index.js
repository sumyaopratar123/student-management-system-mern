const app = require("../index.js");

module.exports = (req, res) => {
  const prefix = "/api/index";

  if (req.url.startsWith(prefix)) {
    req.url = req.url.slice(prefix.length) || "/";
  }

  return app(req, res);
};