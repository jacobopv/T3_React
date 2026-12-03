import { Box, Chip, Paper, Typography } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import { Link } from "react-router-dom";
import ButtonUsage from "./ButtonUsage";

const estilos = {
  primary: {
    fondo: "linear-gradient(135deg, #1B3A6B 0%, #7a4a0f 100%)",
    borde: "primary.main",
    icono: "#F7941D",
    colorBoton: "primary",
  },
  secondary: {
    fondo: "linear-gradient(135deg, #0A3B66 0%, #1E7FC4 100%)",
    borde: "secondary.main",
    icono: "#FFFFFF",
    colorBoton: "inherit",
  },
};

export default function EncabezadoPanel({ titulo, subtitulo, icono, etiqueta, color = "primary" }) {
  const estilo = estilos[color];

  return (
    <Paper
      sx={{
        p: { xs: 3, md: 4 },
        mb: 4,
        background: estilo.fondo,
        border: "2px solid",
        borderColor: estilo.borde,
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        alignItems: { xs: "flex-start", md: "center" },
        gap: 3,
      }}
    >
      <Box sx={{ color: estilo.icono, display: "flex" }}>{icono}</Box>
      <Box sx={{ flexGrow: 1 }}>
        <Chip label={etiqueta} color={color} size="small" sx={{ mb: 1, fontWeight: 700 }} />
        <Typography variant="h4">{titulo}</Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.8)" }}>{subtitulo}</Typography>
      </Box>
      <ButtonUsage
        texto="Ir al landing"
        icono={<HomeIcon />}
        variante="outlined"
        color={estilo.colorBoton}
        component={Link}
        to="/"
      />
    </Paper>
  );
}
