require("dotenv").config();

const express = require("express");
const path = require("path");
const rag = require("./rag");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

let ragReady = false;
let ragError = null;

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", ragReady });
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!ragReady) {
      return res.status(503).json({
        reply:
          "I'm sorry, the support system is still starting up or encountered an error. Please try again in a moment.",
        error: ragError ? ragError.message : "RAG pipeline not ready",
      });
    }

    const reply = await rag.query(message.trim());
    res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err.message);
    res.status(500).json({
      reply:
        "I'm sorry, something went wrong while processing your question. Please try again.",
    });
  }
});

async function startServer() {
  try {
    console.log("Initializing RAG pipeline...");
    await rag.initialize();
    ragReady = true;
    console.log("RAG pipeline ready");
  } catch (err) {
    ragError = err;
    console.error("Failed to initialize RAG pipeline:", err.message);
    console.error("Server will start without RAG — chat will return errors");
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
