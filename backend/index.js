const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("VisionMate Backend Running");
});

// SIGNUP
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name, email, password) VALUES (?,?,?)",
    [name, email, hashed],
    (err) => {
      if (err) return res.status(400).json(err);
      res.json({ message: "Signup success" });
    }
  );
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, result) => {
      if (result.length === 0)
        return res.status(401).json({ message: "User not found" });

      const match = await bcrypt.compare(password, result[0].password);
      if (!match)
        return res.status(401).json({ message: "Wrong password" });

      const token = jwt.sign({ id: result[0].id }, "visionmate_secret");
      res.json({ token });
    }
  );
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
