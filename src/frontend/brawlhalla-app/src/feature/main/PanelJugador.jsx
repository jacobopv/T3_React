import { Avatar, Box, Card, CardContent, Chip, Paper, Typography } from "@mui/material";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import GroupsIcon from "@mui/icons-material/Groups";
import EncabezadoPanel from "../../shared/components/EncabezadoPanel";
import { useAuth } from "../../shared/hooks/useAuth";

const consejos = [
  { icono: <DirectionsRunIcon fontSize="large" color="secondary" />, titulo: "Domina el movimiento", texto: "Aprende a esquivar y a usar los saltos para sobrevivir más tiempo." },
  { icono: <FitnessCenterIcon fontSize="large" color="secondary" />, titulo: "Practica en el entrenamiento", texto: "Prueba combos con cada arma antes de salir a jugar partidas online." },
  { icono: <SportsMmaIcon fontSize="large" color="secondary" />, titulo: "Conoce tus armas", texto: "Cada leyenda usa dos armas; elige la que mejor se adapte a tu estilo." },
];

const modos = [
  { icono: <PersonIcon />, texto: "1v1" },
  { icono: <PeopleIcon />, texto: "2v2" },
  { icono: <GroupsIcon />, texto: "Todos contra todos" },
];

export default function PanelJugador() {
  const { usuarioActual } = useAuth();

  return (
    <Box>
      <EncabezadoPanel
        titulo={`¡Hola, ${usuarioActual.usuario}!`}
        subtitulo="Prepárate para la arena. Esta es tu zona de jugador."
        icono={<SportsEsportsIcon sx={{ fontSize: 64 }} />}
        etiqueta="JUGADOR"
        color="secondary"
      />

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "320px 1fr" }, gap: 3, mb: 4 }}>
        <Card sx={{ border: "1px solid", borderColor: "secondary.main" }}>
          <CardContent sx={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 1, py: 4 }}>
            <Avatar sx={{ width: 80, height: 80, bgcolor: "secondary.main", fontSize: 36, fontWeight: 700 }}>
              {usuarioActual.usuario.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="h5">{usuarioActual.usuario}</Typography>
            <Typography color="text.secondary">{usuarioActual.correo}</Typography>
            <Chip label="Jugador" color="secondary" variant="outlined" />
          </CardContent>
        </Card>

        <Box>
          <Typography variant="h5" gutterBottom>
            Consejos de la arena
          </Typography>
          <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" }, gap: 2 }}>
            {consejos.map((c) => (
              <Card key={c.titulo} sx={{ border: "1px solid", borderColor: "secondary.main" }}>
                <CardContent>
                  {c.icono}
                  <Typography variant="h6" sx={{ mt: 1 }} gutterBottom>
                    {c.titulo}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {c.texto}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        </Box>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Modos para probar
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
          {modos.map((m) => (
            <Chip key={m.texto} icon={m.icono} label={m.texto} color="secondary" sx={{ fontWeight: 700, py: 2.5 }} />
          ))}
        </Box>
      </Paper>
    </Box>
  );
}
