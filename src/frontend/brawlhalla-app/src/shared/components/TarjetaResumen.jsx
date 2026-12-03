import { Box, Card, CardContent, Typography } from "@mui/material";

export default function TarjetaResumen({ icono, titulo, valor, color = "primary" }) {
  return (
    <Card sx={{ border: "1px solid", borderColor: `${color}.main` }}>
      <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ color: `${color}.main`, display: "flex" }}>{icono}</Box>
        <Box>
          <Typography variant="h3" sx={{ lineHeight: 1 }}>
            {valor}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {titulo}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}
