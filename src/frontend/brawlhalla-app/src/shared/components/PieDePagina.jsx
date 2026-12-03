import { Box, Typography } from "@mui/material";

export default function PieDePagina() {
  return (
    <Box
      component="footer"
      sx={{ py: 3, px: 2, textAlign: "center", bgcolor: "background.paper", borderTop: "2px solid", borderColor: "primary.main" }}
    >
      <Typography variant="body2" color="text.secondary">
        Proyecto React de: Jacobo Paniagua · Ficha: 3494620
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Programa de formación: Análisis y desarrollo de software
      </Typography>
    </Box>
  );
}
