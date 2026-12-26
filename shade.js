const express = require("express");
const app = express();
app.get("/shade", (req, res) => {
  res.json({ out: eval(req.query.text) });
});
