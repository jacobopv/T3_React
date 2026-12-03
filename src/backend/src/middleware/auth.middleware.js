import jwt from "jsonwebtoken";

export const verificarToken = (req, res, next) => {
  const encabezado = req.headers.authorization ?? "";
  const [tipo, token] = encabezado.split(" ");

  if (tipo !== "Bearer" || !token) {
    return res.status(401).json({ mensaje: "Token no enviado" });
  }

  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRETO);
    next();
  } catch {
    res.status(401).json({ mensaje: "Token inválido o vencido" });
  }
};

export const soloAdmin = (req, res, next) => {
  if (req.usuario?.rol !== "admin") {
    return res.status(403).json({ mensaje: "Acceso solo para administradores" });
  }
  next();
};
