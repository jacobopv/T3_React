import { useState } from "react";
import { Alert, Stack, TextField, Typography, Link as EnlaceMui } from "@mui/material";
import { Link } from "react-router-dom";
import ContenedorAuth from "../../shared/components/ContenedorAuth";
import ButtonUsage from "../../shared/components/ButtonUsage";
import CampoContrasena from "../../shared/components/CampoContrasena";
import { contrasenaValida } from "../../shared/services/validaciones";

export default function RecuperarContrasena() {
  const [formulario, setFormulario] = useState({ usuario: "", correo: "", nuevaContrasena: "", confirmar: "" });
  const [enviado, setEnviado] = useState(false);

  const manejarCambio = (e) => {
    setEnviado(false);
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const coinciden = formulario.nuevaContrasena === formulario.confirmar;
  const formularioValido =
    formulario.usuario.trim().length > 0 &&
    formulario.correo.trim().length > 0 &&
    contrasenaValida(formulario.nuevaContrasena) &&
    coinciden;

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (formularioValido) setEnviado(true);
  };

  return (
    <ContenedorAuth titulo="Recuperar contraseña" subtitulo="Verifica tu usuario y correo para crear una nueva contraseña">
      <form onSubmit={manejarEnvio}>
        <Stack spacing={2}>
          {enviado && (
            <Alert severity="info">
              Formulario válido. La recuperación aún no está conectada al servidor; por ahora solo funciona el inicio de sesión.
            </Alert>
          )}
          <TextField label="Usuario" name="usuario" value={formulario.usuario} onChange={manejarCambio} required fullWidth />
          <TextField label="Correo" name="correo" type="email" value={formulario.correo} onChange={manejarCambio} required fullWidth />
          <CampoContrasena label="Nueva contraseña" name="nuevaContrasena" value={formulario.nuevaContrasena} onChange={manejarCambio} />
          <CampoContrasena
            label="Confirmar nueva contraseña"
            name="confirmar"
            value={formulario.confirmar}
            onChange={manejarCambio}
            mostrarReglas={false}
            error={formulario.confirmar.length > 0 && !coinciden}
            helperText={formulario.confirmar.length > 0 && !coinciden ? "Las contraseñas no coinciden" : ""}
          />
          <ButtonUsage texto="Cambiar contraseña" tipo="submit" completo disabled={!formularioValido} />
          <Typography variant="body2" align="center">
            <EnlaceMui component={Link} to="/login">Volver a iniciar sesión</EnlaceMui>
          </Typography>
        </Stack>
      </form>
    </ContenedorAuth>
  );
}
