const URL_BASE = (import.meta.env.VITE_API_URL ?? "http://localhost:3000").trim().replace(/\/+$/, "");
const URL_API = URL_BASE.endsWith("/api") ? URL_BASE : `${URL_BASE}/api`;
const CLAVE_SESION = "brawl_sesion";
const CLAVE_TOKEN = "brawl_token";

const llamarApi = async (ruta, opciones = {}) => {
  let respuesta;
  try {
    respuesta = await fetch(`${URL_API}${ruta}`, opciones);
  } catch {
    throw new Error("No se pudo conectar con el servidor");
  }
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(datos.mensaje ?? "Ocurrió un error");
  return datos;
};

export const obtenerSesion = () => {
  const sesion = localStorage.getItem(CLAVE_SESION);
  return sesion ? JSON.parse(sesion) : null;
};

export const obtenerToken = () => localStorage.getItem(CLAVE_TOKEN);

export const iniciarSesion = async ({ usuario, contrasena }) => {
  const datos = await llamarApi("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ usuario, contrasena }),
  });
  localStorage.setItem(CLAVE_TOKEN, datos.token);
  localStorage.setItem(CLAVE_SESION, JSON.stringify(datos.usuario));
  return datos.usuario;
};

export const cerrarSesion = () => {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_SESION);
};

export const obtenerUsuarios = async () => {
  const datos = await llamarApi("/usuarios", {
    headers: { Authorization: `Bearer ${obtenerToken()}` },
  });
  return datos.usuarios;
};
