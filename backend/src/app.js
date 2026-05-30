import express from "express";
import cors from "cors";
import formRoutes from "./routes/formRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "healthy"
  });
});

app.use("/api/form", formRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});