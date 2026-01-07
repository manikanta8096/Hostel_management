// server.js
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Connect to SQLite
const db = new sqlite3.Database("hostel.db", (err) => {
  if (err) {
    console.error("❌ Could not connect to database", err);
  } else {
    console.log("✅ Connected to SQLite database");
  }
});

// Create complaints table if not exists
db.run(`CREATE TABLE IF NOT EXISTS complaints (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT,
  subject TEXT,
  room TEXT,
  description TEXT,
  status TEXT DEFAULT 'Pending'
)`);

// ➕ Add complaint
app.post("/complaints", (req, res) => {
  const { username, subject, room, description } = req.body;
  db.run(
    "INSERT INTO complaints (username, subject, room, description) VALUES (?, ?, ?, ?)",
    [username, subject, room, description],
    function (err) {
      if (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to add complaint" });
      } else {
        res.json({ id: this.lastID, message: "Complaint added" });
      }
    }
  );
});

// 📜 Get all complaints
app.get("/complaints", (req, res) => {
  db.all("SELECT * FROM complaints", [], (err, rows) => {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to fetch complaints" });
    } else {
      res.json(rows);
    }
  });
});

// ✅ Update complaint status (for Admin)
app.put("/complaints/:id", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  db.run("UPDATE complaints SET status = ? WHERE id = ?", [status, id], function (err) {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to update status" });
    } else {
      res.json({ updated: this.changes });
    }
  });
});

// ❌ Delete complaint (for Admin)
app.delete("/complaints/:id", (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM complaints WHERE id = ?", [id], function (err) {
    if (err) {
      console.error(err);
      res.status(500).json({ error: "Failed to delete complaint" });
    } else {
      res.json({ deleted: this.changes });
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
