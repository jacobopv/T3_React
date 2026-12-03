import { Box, Paper, Typography } from "@mui/material";
import BarraNavegacion from "./BarraNavegacion";
import PieDePagina from "./PieDePagina";

export default function ContenedorAuth({ titulo, subtitulo, children }) {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <BarraNavegacion />
      <Box
        sx={{
          flexGrow: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
          background: "linear-gradient(135deg, #0A1A33 0%, #1B3A6B 100%)",
        }}
      >
        <Paper elevation={8} sx={{ p: 4, width: "100%", maxWidth: 440, border: "1px solid #F7941D55" }}>
          <Typography variant="h4" color="primary" gutterBottom>
            {titulo}
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            {subtitulo}
          </Typography>
          {children}
        </Paper>
      </Box>
      <PieDePagina />
    </Box>
  );
}
