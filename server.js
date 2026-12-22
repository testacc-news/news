
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Brawl Arena News Server is online!");
});

app.get("/news", (req, res) => {
  try {
    const file = path.join(__dirname, "news.json");
    const news = JSON.parse(fs.readFileSync(file, "utf8"));
    res.json(news);
  } catch (error) {
    res.status(500).json({
      error: "Could not load news"
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`News server running on port ${PORT}`);
});
