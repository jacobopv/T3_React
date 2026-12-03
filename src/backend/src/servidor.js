import "dotenv/config";
import express from "express";
import cors from "cors";
import { pool } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import usuariosRoutes from "./routes/usuarios.routes.js";

const app = express();
const PUERTO = process.env.PORT ?? 3000;

const origenesPermitidos = [process.env.FRONTEND_URL, ...(process.env.CORS_ORIGINS ?? "").split(",")]
  .map((origen) => origen?.trim().replace(/\/+$/, ""))
  .filter(Boolean);

if (origenesPermitidos.length === 0) origenesPermitidos.push("http://localhost:5173");

app.use(cors({ origin: origenesPermitidos }));
app.use(express.json());

app.get("/api/salud", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT NOW() AS hora");
    res.json({ estado: "ok", baseDeDatos: "conectada", hora: rows[0].hora });
  } catch (error) {
    res.status(500).json({ estado: "error", mensaje: error.message });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuariosRoutes);

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
  console.log("Orígenes permitidos:", origenesPermitidos.join(", "));
});
