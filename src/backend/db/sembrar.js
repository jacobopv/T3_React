import bcrypt from "bcryptjs";
import { pool } from "../src/config/db.js";

const usuariosIniciales = [
  { nombre: "admin", correo: "admin@brawl.com", contrasena: "admin123", rol: "admin" },
  { nombre: "jugador", correo: "jugador@brawl.com", contrasena: "jugador123", rol: "usuario" },
];

const asignacionesIniciales = [
  { nombre: "admin", proyecto: "PRJ-001", rol: "admin", horas: 20 },
  { nombre: "admin", proyecto: "PRJ-002", rol: "admin", horas: 15 },
  { nombre: "admin", proyecto: "PRJ-003", rol: "admin", horas: 10 },
  { nombre: "jugador", proyecto: "PRJ-001", rol: "usuario", horas: 8 },
  { nombre: "jugador", proyecto: "PRJ-003", rol: "usuario", horas: 5 },
];

try {
  for (const u of usuariosIniciales) {
    const hash = await bcrypt.hash(u.contrasena, 10);
    await pool.query(
      `INSERT INTO users (name_user, email, password, id_rol)
       VALUES ($1, $2, $3, (SELECT id_rol FROM rol WHERE name_rol = $4))
       ON CONFLICT (name_user) DO UPDATE
       SET email = EXCLUDED.email, password = EXCLUDED.password, id_rol = EXCLUDED.id_rol`,
      [u.nombre, u.correo, hash, u.rol]
    );
    console.log(`Usuario listo: ${u.nombre} (${u.rol})`);
  }

  for (const a of asignacionesIniciales) {
    await pool.query(
      `INSERT INTO assignment (id_user, id_project, id_rol, assigned_hours)
       VALUES (
         (SELECT id_user FROM users WHERE name_user = $1),
         $2,
         (SELECT id_rol FROM rol WHERE name_rol = $3),
         $4
       )
       ON CONFLICT (id_user, id_project) DO UPDATE
       SET id_rol = EXCLUDED.id_rol, assigned_hours = EXCLUDED.assigned_hours`,
      [a.nombre, a.proyecto, a.rol, a.horas]
    );
    console.log(`Asignación lista: ${a.nombre} -> ${a.proyecto} (${a.horas} h)`);
  }
} catch (error) {
  console.error("No se pudo sembrar la base de datos:", error.message || error);
  process.exitCode = 1;
} finally {
  await pool.end();
}
