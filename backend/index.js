require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const fs = require("fs");
const db = require("./db");

const app = express();

/* =======================
   MIDDLEWARES
======================= */
app.use(cors());
app.use(express.json());

app.use(
  rateLimit({
    windowMs: 60 * 1000,
    max: 30,
  })
);

/* =======================
   HEALTH CHECK ROUTES ✅
======================= */
app.get("/", (req, res) => {
  res.send("WeiterEdge Backend is running successfully 🚀");
});

app.get("/api", (req, res) => {
  res.json({
    status: "success",
    message: "API is working",
  });
});

/* =======================
   LOAD DOCUMENTS
======================= */
const docs = JSON.parse(fs.readFileSync("./docs.json", "utf-8"));

function findAnswer(question) {
  const q = question.toLowerCase();
  for (const doc of docs) {
    if (q.includes(doc.title.toLowerCase())) {
      return doc.content;
    }
  }
  return null;
}

/* =======================
   CHAT ENDPOINT
======================= */
app.post("/api/chat", (req, res) => {
  const { sessionId, message } = req.body;

  if (!sessionId || !message) {
    return res.status(400).json({
      error: "sessionId and message required",
    });
  }

  db.run(`INSERT OR IGNORE INTO sessions (id) VALUES (?)`, [sessionId]);

  db.run(
    `INSERT INTO messages (session_id, role, content) VALUES (?, ?, ?)`,
    [sessionId, "user", message]
  );

  const answer = findAnswer(message);
  const reply = answer || "Sorry, I don’t have information about that.";

  db.run(
    `INSERT INTO messages (session_id, role, content) VALUES (?, ?, ?)`,
    [sessionId, "assistant", reply]
  );

  res.json({
    reply,
    tokensUsed: reply.length,
  });
});

/* =======================
   CONVERSATIONS
======================= */
app.get("/api/conversations/:sessionId", (req, res) => {
  db.all(
    `SELECT role, content, created_at
     FROM messages
     WHERE session_id = ?
     ORDER BY created_at`,
    [req.params.sessionId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "DB error" });
      }
      res.json(rows);
    }
  );
});

/* =======================
   SESSIONS
======================= */
app.get("/api/sessions", (req, res) => {
  db.all(
    `SELECT id AS sessionId, updated_at AS lastUpdated FROM sessions`,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: "DB error" });
      }
      res.json(rows);
    }
  );
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});