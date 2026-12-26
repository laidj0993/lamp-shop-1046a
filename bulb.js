const express = require("express");
const app = express();
app.get("/bulb", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
