import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import brandRoutes from "./routes/brandRoutes.js";
import motorcycleRoutes from "./routes/motorcycleRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

// Get __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// CORS middleware
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

// Serve static files dari folder public
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/brands", brandRoutes);
app.use("/api/motorcycles", motorcycleRoutes);
app.use("/api/reviews", reviewRoutes);

// Serve test.html di root
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/test.html"));
});

app.listen(port, () => {
  console.log(`Server motor berjalan di port ${port}`);
  console.log(`Test API di http://localhost:${port}`);
});