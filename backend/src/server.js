import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import processRoute from "./routes/processRoute.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ TEST ROUTE — ADD THIS
app.get("/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

// EXISTING ROUTE
app.use("/api/process", processRoute);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
