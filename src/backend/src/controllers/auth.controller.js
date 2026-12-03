import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";
import { validarContrasena } from "../utils/validaciones.js";

const registrarIntento = async (idUsuario, nombre, exito) => {
  try {
    await pool.query(
      "INSERT INTO login_log (id_user, name_attempt, success) VALUES ($1, $2, $3)",
      [idUsuario, nombre.slice(0, 100), exito]
    );
  } catch (error) {
    console.error("No se pudo guardar el registro de acceso:", error.message);
  }
};

export const iniciarSesion = async (req, res) => {
  const { usuario, contrasena } = req.body ?? {};

  if (typeof usuario !== "string" || !usuario.trim()) {
    return res.status(400).json({ mensaje: "El usuario es obligatorio" });
  }

  const errorContrasena = validarContrasena(contrasena);
  if (errorContrasena) {
    return res.status(400).json({ mensaje: errorContrasena });
  }

  const nombre = usuario.trim();

  try {
    const { rows } = await pool.query(
      `SELECT u.id_user, u.name_user, u.email, u.password, u.active, r.name_rol
       FROM users u
       JOIN rol r ON r.id_rol = u.id_rol
       WHERE LOWER(u.name_user) = LOWER($1)`,
      [nombre]
    );
    const encontrado = rows[0];
    const valido = encontrado && (await bcrypt.compare(contrasena, encontrado.password));

    if (!valido) {
      await registrarIntento(encontrado?.id_user ?? null, nombre, false);
      return res.status(401).json({ mensaje: "Usuario o contraseña incorrectos" });
    }

    if (!encontrado.active) {
      await registrarIntento(encontrado.id_user, nombre, false);
      return res.status(403).json({ mensaje: "Tu cuenta está desactivada" });
    }

    await registrarIntento(encontrado.id_user, nombre, true);

    const token = jwt.sign(
      { id: encontrado.id_user, usuario: encontrado.name_user, rol: encontrado.name_rol },
      process.env.JWT_SECRETO,
      { expiresIn: "2h" }
    );

    res.json({
      token,
      usuario: {
        id: encontrado.id_user,
        usuario: encontrado.name_user,
        correo: encontrado.email,
        rol: encontrado.name_rol,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error interno del servidor" });
  }
};

export const obtenerPerfil = (req, res) => {
  res.json({ usuario: req.usuario });
};
