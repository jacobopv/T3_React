import { Box, Container } from "@mui/material";
import BarraNavegacion from "../../shared/components/BarraNavegacion";
import PieDePagina from "../../shared/components/PieDePagina";
import { useAuth } from "../../shared/hooks/useAuth";
import PanelAdmin from "./PanelAdmin";
import PanelJugador from "./PanelJugador";

export default function Principal() {
  const { usuarioActual } = useAuth();
  const esAdmin = usuarioActual.rol === "admin";

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: esAdmin
          ? "linear-gradient(180deg, #0A1A33 0%, #0A1A33 100%)"
          : "linear-gradient(180deg, #0A1A33 0%, #0d3358 100%)",
      }}
    >
      <BarraNavegacion />
      <Container maxWidth="lg" sx={{ py: 5, flexGrow: 1 }}>
        {esAdmin ? <PanelAdmin /> : <PanelJugador />}
      </Container>
      <PieDePagina />
    </Box>
  );
}
