const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const urlRoutes = require("./routes/urlRoutes");
const Url = require("./models/Url");

const app = express();

/* Middleware */
app.use(cors()); // Allow all origins during development
app.use(express.json());

/* Routes */
app.use("/api/auth", authRoutes);
app.use("/api/url", urlRoutes);

/* Home Route */
app.get("/", (req, res) => {
  res.send("URL Shortener API Running 🚀");
});

/* Redirect Route */
app.get("/:shortCode", async (req, res) => {
  try {
    const url = await Url.findOne({
      shortCode: req.params.shortCode,
    });

    if (!url) {
      return res.status(404).send("URL not found");
    }

    url.clicks += 1;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

/* MongoDB Connection */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

/* Start Server */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});