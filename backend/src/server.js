require("dotenv").config();
const express = require("express");
const cors = require("cors");
const {
  generateCarouselContent,
  generateImage,
  regenerateSlide,
} = require("./aiService");

const app = express();
const PORT = process.env.PORT || 8787;

app.use(
  cors({
    origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  })
);
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "social-media-studio-api" });
});

app.post("/api/generate/content", async (req, res) => {
  try {
    const { idea, template } = req.body || {};
    if (!idea) return res.status(400).json({ error: "Idea is required." });

    const payload = await generateCarouselContent(idea, template);
    res.json(payload);
  } catch (error) {
    res.status(500).json({ error: error.message || "Content generation failed." });
  }
});

app.post("/api/generate/image", async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt) return res.status(400).json({ error: "Prompt is required." });
    const payload = await generateImage(prompt);
    res.json(payload);
  } catch (error) {
    res.status(500).json({ error: error.message || "Image generation failed." });
  }
});

app.post("/api/generate/slide", async (req, res) => {
  try {
    const { idea, slideIndex, currentSlide } = req.body || {};
    if (!idea || typeof slideIndex !== "number" || !currentSlide) {
      return res.status(400).json({ error: "idea, slideIndex and currentSlide are required." });
    }
    const payload = await regenerateSlide({ idea, slideIndex, currentSlide });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ error: error.message || "Slide regeneration failed." });
  }
});

app.listen(PORT, () => {
  console.log(`Social Media Studio API running on http://localhost:${PORT}`);
});
