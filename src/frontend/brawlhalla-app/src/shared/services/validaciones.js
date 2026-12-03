export const reglasContrasena = [
  { id: "longitud", texto: "Mínimo 8 caracteres", cumple: (c) => c.length >= 8 },
  { id: "letra", texto: "Al menos una letra", cumple: (c) => /[A-Za-z]/.test(c) },
  { id: "numero", texto: "Al menos un número", cumple: (c) => /\d/.test(c) },
  { id: "espacios", texto: "Sin espacios", cumple: (c) => !/\s/.test(c) },
];

export const contrasenaValida = (contrasena) =>
  reglasContrasena.every((regla) => regla.cumple(contrasena));
