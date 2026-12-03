import { useState } from "react";
import { Alert, Stack, TextField, Typography, Link as EnlaceMui } from "@mui/material";
import { Link } from "react-router-dom";
import ContenedorAuth from "../../shared/components/ContenedorAuth";
import ButtonUsage from "../../shared/components/ButtonUsage";
import CampoContrasena from "../../shared/components/CampoContrasena";
import { contrasenaValida } from "../../shared/services/validaciones";

export default function Registro() {
  const [formulario, setFormulario] = useState({ usuario: "", correo: "", contrasena: "", confirmar: "" });
  const [enviado, setEnviado] = useState(false);

  const manejarCambio = (e) => {
    setEnviado(false);
    setFormulario({ ...formulario, [e.target.name]: e.target.value });
  };

  const coinciden = formulario.contrasena === formulario.confirmar;
  const formularioValido =
    formulario.usuario.trim().length > 0 &&
    formulario.correo.trim().length > 0 &&
    contrasenaValida(formulario.contrasena) &&
    coinciden;

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (formularioValido) setEnviado(true);
  };

  return (
    <ContenedorAuth titulo="Crear cuenta" subtitulo="Únete a la arena de Brawlhalla">
      <form onSubmit={manejarEnvio}>
        <Stack spacing={2}>
          {enviado && (
            <Alert severity="info">
              Formulario válido. El registro aún no está conectado al servidor; por ahora solo funciona el inicio de sesión.
            </Alert>
          )}
          <TextField label="Usuario" name="usuario" value={formulario.usuario} onChange={manejarCambio} required fullWidth />
          <TextField label="Correo" name="correo" type="email" value={formulario.correo} onChange={manejarCambio} required fullWidth />
          <CampoContrasena value={formulario.contrasena} onChange={manejarCambio} />
          <CampoContrasena
            label="Confirmar contraseña"
            name="confirmar"
            value={formulario.confirmar}
            onChange={manejarCambio}
            mostrarReglas={false}
            error={formulario.confirmar.length > 0 && !coinciden}
            helperText={formulario.confirmar.length > 0 && !coinciden ? "Las contraseñas no coinciden" : ""}
          />
          <ButtonUsage texto="Registrarme" tipo="submit" completo disabled={!formularioValido} />
          <Typography variant="body2" align="center">
            ¿Ya tienes cuenta? <EnlaceMui component={Link} to="/login">Inicia sesión</EnlaceMui>
          </Typography>
        </Stack>
      </form>
    </ContenedorAuth>
  );
}
