const express = require("express");
const app = express();
app.get("/plain", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
