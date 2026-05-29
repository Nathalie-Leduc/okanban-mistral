import "dotenv/config";
import express from "express";
import { errorHandler } from "./middlewares/common.middleware.js";
import listRoutes from "./routes/list.routes.js";
import cardRoutes from "./routes/card.routes.js";
import tagRoutes from "./routes/tag.routes.js";
import authRoutes from "./routes/auth.routes.js";
import mistralRoutes from "./routes/mistral.routes.js"
import cors from "cors";
import { xss } from "express-xss-sanitizer";
import { authenticate } from "./middlewares/auth.middleware.js";

const PORT = process.env.PORT || 3000;

const app = express();

// CORS Policy (npm i cors)
// Permet de bloquer les requêtes HTTP de notre API.
// On autorise seulement "http://localhost:5173" à faire des requêtes.
app.use(cors({
  origin: "http://localhost:5173"
}));

// Prevention des failles XSS
app.use(xss());

app.use(express.json());

// Route de test publique (Accessible sans token)
app.get("/", (req, res) => {
  res.json({ message: "Welcome to the API!" });
});

app.use("/auth", authRoutes);

app.use(authenticate);

// Routes protégées
app.use("/lists", listRoutes);
app.use("/cards", cardRoutes);
app.use("/tags", tagRoutes);
app.use("/mistral", mistralRoutes);


app.use(errorHandler);
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
