import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// 🔁 Proxy endpoint
app.get("/", async (req, res) => {
  const target = req.query.url;
  if (!target) return res.status(400).send("No URL provided.");

  try {
    const response = await fetch(target, {
      headers: { "User-Agent": "Mozilla/5.0 (LemonProxy)" }
    });
    const text = await response.text();

    // Modify CSP to allow embedding in iframe
    res.setHeader("Content-Security-Policy", "frame-ancestors *");
    res.send(text);
  } catch (err) {
    res.status(500).send(`Error fetching: ${err.message}`);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🍋 Lemon Proxy running on port ${PORT}`));
