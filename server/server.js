require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  session({
    secret: "sporify-secret-key",
    resave: false,
    saveUninitialized: true,
  })
);

app.get("/", (req, res) => {
  res.send("🎵 SPORIFY Backend is Running Successfully!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    app: "SPORIFY",
    version: "2.0.0",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 SPORIFY Server running at http://localhost:${PORT}`);
});