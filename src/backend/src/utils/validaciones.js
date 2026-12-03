export const validarContrasena = (contrasena) => {
  if (typeof contrasena !== "string" || contrasena.length === 0) return "La contraseña es obligatoria";
  if (contrasena.length < 8) return "La contraseña debe tener mínimo 8 caracteres";
  if (contrasena.length > 72) return "La contraseña no puede superar los 72 caracteres";
  if (/\s/.test(contrasena)) return "La contraseña no puede tener espacios";
  if (!/[A-Za-z]/.test(contrasena)) return "La contraseña debe incluir al menos una letra";
  if (!/\d/.test(contrasena)) return "La contraseña debe incluir al menos un número";
  return null;
};
