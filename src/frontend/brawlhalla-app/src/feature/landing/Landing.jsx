import { Box, Container, Typography, Card, CardContent, Stack, Chip } from "@mui/material";
import { Link } from "react-router-dom";
import BoltIcon from "@mui/icons-material/Bolt";
import GroupsIcon from "@mui/icons-material/Groups";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import SportsEsportsIcon from "@mui/icons-material/SportsEsports";
import BarraNavegacion from "../../shared/components/BarraNavegacion";
import ButtonUsage from "../../shared/components/ButtonUsage";
import PieDePagina from "../../shared/components/PieDePagina";
import portada from "../../assets/brawlhalla-portada.webp";
import poster from "../../assets/brawlhalla-poster.png";
import logo from "../../assets/brawlhalla-logo.png";

const caracteristicas = [
  { icono: <BoltIcon fontSize="large" color="primary" />, titulo: "Combate rápido", texto: "Un juego de pelea de plataformas donde cada golpe, esquiva y combo cuenta." },
  { icono: <GroupsIcon fontSize="large" color="primary" />, titulo: "Multijugador", texto: "Hasta 8 jugadores online, partidas 1v1, 2v2 y todos contra todos." },
  { icono: <EmojiEventsIcon fontSize="large" color="primary" />, titulo: "Gratis y competitivo", texto: "Gratuito para jugar, con modo clasificatorio y juego cruzado entre plataformas." },
  { icono: <SportsEsportsIcon fontSize="large" color="primary" />, titulo: "Muchas leyendas", texto: "Decenas de leyendas, cada una con dos armas y estilos de juego únicos." },
];

const leyendas = [
  "Bödvar", "Hattori", "Orion", "Ember",
  "Thor", "Mako", "Ada", "Cassidy",
  "Kaya", "Tezca", "Val", "Artemis",
];

const marcoImagen = {
  display: "block",
  width: "100%",
  borderRadius: 3,
  border: "3px solid",
  borderColor: "primary.main",
  boxShadow: "0 8px 24px rgba(0,0,0,0.5)",
};

export default function Landing() {
  return (
    <Box>
      <BarraNavegacion />

      <Box
        component="img"
        src={portada}
        alt="Leyendas de Brawlhalla"
        sx={{
          display: "block",
          width: "100%",
          height: { xs: 240, sm: 380, md: 520 },
          objectFit: "cover",
          objectPosition: "center",
        }}
      />

      <Box
        sx={{
          py: { xs: 5, md: 7 },
          textAlign: "center",
          background: "linear-gradient(135deg, #0A1A33 0%, #1B3A6B 60%, #5a3a12 100%)",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h4" sx={{ mb: 1 }}>
            Entra al Valhalla y demuestra quién manda en la arena
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            Elige tu leyenda, toma tus armas y pelea contra jugadores de todo el mundo.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "center" }}>
            <ButtonUsage texto="Iniciar sesión" component={Link} to="/login" />
            <ButtonUsage texto="Crear cuenta" variante="outlined" component={Link} to="/registro" />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "340px 1fr" },
            gap: { xs: 5, md: 6 },
            alignItems: "center",
          }}
        >
          <Box component="img" src={poster} alt="Bödvar y Hattori, leyendas de Brawlhalla" sx={{ ...marcoImagen, maxWidth: 340, mx: "auto" }} />

          <Box>
            <Typography variant="h3" gutterBottom>
              ¿Qué es Brawlhalla?
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 4 }}>
              Brawlhalla es un juego de lucha en plataformas, gratuito, donde los combatientes se enfrentan
              para sacar a sus rivales de la arena usando armas, habilidades y mucha estrategia.
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" }, gap: 3 }}>
              {caracteristicas.map((item) => (
                <Card key={item.titulo} sx={{ border: "1px solid #F7941D55" }}>
                  <CardContent>
                    {item.icono}
                    <Typography variant="h6" sx={{ mt: 1 }} gutterBottom>
                      {item.titulo}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.texto}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>

      <Box sx={{ py: 8, bgcolor: "background.paper" }}>
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography variant="h3" gutterBottom>
            Algunas leyendas
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr)" },
              gap: 1.5,
              mt: 4,
            }}
          >
            {leyendas.map((nombre) => (
              <Chip key={nombre} label={nombre} color="primary" sx={{ fontWeight: 700, fontSize: "1rem", py: 2.5, width: "100%" }} />
            ))}
          </Box>
        </Container>
      </Box>

      <Container maxWidth="sm" sx={{ py: 8, textAlign: "center" }}>
        <Box component="img" src={logo} alt="Logo de Brawlhalla" sx={{ ...marcoImagen, mb: 4 }} />
        <Typography variant="h4" gutterBottom>
          ¿Listo para entrar a la arena?
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Inicia sesión o crea tu cuenta para entrar al panel.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "center" }}>
          <ButtonUsage texto="Iniciar sesión" component={Link} to="/login" />
          <ButtonUsage texto="Registrarse" variante="outlined" component={Link} to="/registro" />
        </Stack>
      </Container>

      <PieDePagina />
    </Box>
  );
}
