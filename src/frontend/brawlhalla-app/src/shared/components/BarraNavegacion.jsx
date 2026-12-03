import { AppBar, Toolbar, Typography, Box, Container, Chip } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import SportsMmaIcon from "@mui/icons-material/SportsMma";
import ButtonUsage from "./ButtonUsage";
import { useAuth } from "../hooks/useAuth";

export default function BarraNavegacion() {
  const { usuarioActual, cerrarSesion } = useAuth();
  const navegar = useNavigate();

  const salir = () => {
    cerrarSesion();
    navegar("/");
  };

  return (
    <AppBar position="sticky" color="default" elevation={0} sx={{ borderBottom: "2px solid", borderColor: "primary.main" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: { xs: 0.5, sm: 1 }, px: { xs: 1, sm: 0 } }}>
          <SportsMmaIcon color="primary" />
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: "primary.main", fontWeight: 900, textDecoration: "none", letterSpacing: 1, fontSize: { xs: "1rem", sm: "1.25rem" } }}
          >
            BRAWLHALLA
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          {usuarioActual ? (
            <>
              <Chip label={`${usuarioActual.usuario} · ${usuarioActual.rol}`} color="secondary" variant="outlined" sx={{ display: { xs: "none", sm: "inline-flex" } }} />
              <ButtonUsage texto="Panel" tamano="medium" variante="text" component={Link} to="/principal" sx={{ whiteSpace: "nowrap", minWidth: 0, px: { xs: 1, sm: 2 } }} />
              <ButtonUsage texto="Salir" tamano="medium" onClick={salir} sx={{ whiteSpace: "nowrap", minWidth: 0, px: { xs: 1, sm: 2 } }} />
            </>
          ) : (
            <>
              <ButtonUsage texto="Iniciar sesión" tamano="medium" variante="text" component={Link} to="/login" sx={{ whiteSpace: "nowrap", minWidth: 0, px: { xs: 1, sm: 2 } }} />
              <ButtonUsage texto="Registrarse" tamano="medium" component={Link} to="/registro" sx={{ whiteSpace: "nowrap", minWidth: 0, px: { xs: 1, sm: 2 } }} />
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
}
