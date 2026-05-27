const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const pool = require("./src/config/db");

const lessonRoutes = require("./src/routes/lessonRoutes");
const errorMiddleware = require("./src/middlewares/errorMiddleware");

dotenv.config();

const app = express();

app.use(cors({ origin: "http://localhost:5173", credentials: true }));

app.use(express.json());

app.use("/api", lessonRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 8000;

app.listen(PORT, async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS lessons (
      id SERIAL PRIMARY KEY,
      course_id INTEGER NOT NULL,
      title VARCHAR(255) NOT NULL,
      content TEXT,
      order_index INTEGER DEFAULT 1,
      duration_min INTEGER,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
  console.log("Lessons table ready");
  console.log(`Server running on port ${PORT}`);
});
