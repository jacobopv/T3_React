import { useState } from "react";
import { Alert, Stack, TextField, Typography, Link as EnlaceMui } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import ContenedorAuth from "../../shared/components/ContenedorAuth";
import ButtonUsage from "../../shared/components/ButtonUsage";
import CampoContrasena from "../../shared/components/CampoContrasena";
import { useAuth } from "../../shared/hooks/useAuth";
import { contrasenaValida } from "../../shared/services/validaciones";

export default function Login() {
  const { iniciarSesion } = useAuth();
  const navegar = useNavigate();
  const [formulario, setFormulario] = useState({ usuario: "", contrasena: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarCambio = (e) => setFormulario({ ...formulario, [e.target.name]: e.target.value });

  const formularioValido = formulario.usuario.trim().length > 0 && contrasenaValida(formulario.contrasena);

  const manejarEnvio = async (e) => {
    e.preventDefault();
    if (!formularioValido) return;
    setError("");
    setCargando(true);
    try {
      await iniciarSesion({ usuario: formulario.usuario.trim(), contrasena: formulario.contrasena });
      navegar("/principal");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <ContenedorAuth titulo="Iniciar sesión" subtitulo="Ingresa con tu usuario y contraseña">
      <form onSubmit={manejarEnvio}>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField label="Usuario" name="usuario" value={formulario.usuario} onChange={manejarCambio} required fullWidth />
          <CampoContrasena value={formulario.contrasena} onChange={manejarCambio} />
          <ButtonUsage
            texto={cargando ? "Entrando..." : "Entrar"}
            tipo="submit"
            completo
            disabled={cargando || !formularioValido}
          />
          <Typography variant="body2" align="center">
            <EnlaceMui component={Link} to="/recuperar">¿Olvidaste tu contraseña?</EnlaceMui>
          </Typography>
          <Typography variant="body2" align="center">
            ¿No tienes cuenta? <EnlaceMui component={Link} to="/registro">Regístrate</EnlaceMui>
          </Typography>
        </Stack>
      </form>
    </ContenedorAuth>
  );
}
