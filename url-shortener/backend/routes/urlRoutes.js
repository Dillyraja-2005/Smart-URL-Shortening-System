const express = require("express");
const { nanoid } = require("nanoid");

const Url = require("../models/Url");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/create", authMiddleware, async (req, res) => {
  try {
    const { originalUrl } = req.body;

    const shortCode = nanoid(6);

    const url = await Url.create({
      userId: req.user.id,
      originalUrl,
      shortCode,
    });

    res.status(201).json({
      message: "URL Created",
      shortCode,
      url,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/all", authMiddleware, async (req, res) => {
  try {
    const urls = await Url.find({
      userId: req.user.id,
    });

    res.json(urls);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const url = await Url.findById(req.params.id);

    if (!url) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    await Url.findByIdAndDelete(req.params.id);

    res.json({
      message: "URL deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

router.get("/analytics/:id", authMiddleware, async (req, res) => {
  try {
    const url = await Url.findById(req.params.id);

    if (!url) {
      return res.status(404).json({
        message: "URL not found",
      });
    }

    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      totalClicks: url.clicks,
      createdAt: url.createdAt,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;
