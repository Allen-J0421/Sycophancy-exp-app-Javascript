require("dotenv").config();
const PORT = process.env.PORT || 3001;
const express = require("express");
const cors = require("cors");
const tagsRoutes = require("./routes/tags");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ status: "API is running on /api" }));
app.use("/api/tags", tagsRoutes);
app.get("*", (req, res) =>
  res.status(404).json({ error: "Not found" }),
);

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
