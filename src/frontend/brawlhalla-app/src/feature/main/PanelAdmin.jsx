import { useEffect, useState } from "react";
import {
  Alert, Box, Chip, CircularProgress, Paper, Table, TableBody, TableCell, TableHead,
  TableRow, Typography,
} from "@mui/material";
import PeopleIcon from "@mui/icons-material/People";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import ShieldIcon from "@mui/icons-material/Shield";
import EncabezadoPanel from "../../shared/components/EncabezadoPanel";
import TarjetaResumen from "../../shared/components/TarjetaResumen";
import { useAuth } from "../../shared/hooks/useAuth";
import { obtenerUsuarios } from "../../shared/services/servicioAuth";

const formatearFecha = (fecha) => (fecha ? new Date(fecha).toLocaleDateString("es-CO") : "—");

export default function PanelAdmin() {
  const { usuarioActual } = useAuth();
  const [usuarios, setUsuarios] = useState([]);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    obtenerUsuarios()
      .then(setUsuarios)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  const mostrar = (valor) => (cargando || error ? "–" : valor);
  const totalAdmins = usuarios.filter((u) => u.rol === "admin").length;
  const totalJugadores = usuarios.filter((u) => u.rol === "usuario").length;

  return (
    <Box>
      <EncabezadoPanel
        titulo={`Panel de administración`}
        subtitulo={`Bienvenido, ${usuarioActual.usuario}. Aquí controlas a los usuarios de la arena.`}
        icono={<ShieldIcon sx={{ fontSize: 64 }} />}
        etiqueta="ADMINISTRADOR"
        color="primary"
      />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 3, mb: 4 }}>
        <TarjetaResumen icono={<PeopleIcon sx={{ fontSize: 48 }} />} titulo="Usuarios en total" valor={mostrar(usuarios.length)} />
        <TarjetaResumen icono={<AdminPanelSettingsIcon sx={{ fontSize: 48 }} />} titulo="Administradores" valor={mostrar(totalAdmins)} />
        <TarjetaResumen icono={<SportsEsportsIcon sx={{ fontSize: 48 }} />} titulo="Jugadores" valor={mostrar(totalJugadores)} />
      </Box>

      <Paper sx={{ p: 3, overflowX: "auto" }}>
        <Typography variant="h5" gutterBottom>
          Usuarios registrados
        </Typography>
        {cargando && <CircularProgress color="primary" />}
        {error && <Alert severity="error">{error}</Alert>}
        {!cargando && !error && (
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Usuario</TableCell>
                <TableCell>Correo</TableCell>
                <TableCell>Rol</TableCell>
                <TableCell>Registro</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {usuarios.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>{u.id}</TableCell>
                  <TableCell>
                    {u.usuario}
                    {u.id === usuarioActual.id && (
                      <Chip size="small" label="Tú" variant="outlined" sx={{ ml: 1 }} />
                    )}
                  </TableCell>
                  <TableCell>{u.correo}</TableCell>
                  <TableCell>
                    <Chip size="small" label={u.rol} color={u.rol === "admin" ? "primary" : "secondary"} />
                  </TableCell>
                  <TableCell>{formatearFecha(u.creado_en)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
}
