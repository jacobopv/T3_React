import { createTheme } from "@mui/material/styles";

export const tema = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#F7941D", contrastText: "#0A1A33" },
    secondary: { main: "#2EA3F2" },
    background: { default: "#0A1A33", paper: "#13294B" },
    text: { primary: "#FFFFFF", secondary: "#B8C7E0" },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Roboto", "Arial", sans-serif',
    h1: { fontWeight: 900 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 800 },
    h4: { fontWeight: 700 },
    button: { fontWeight: 700, textTransform: "none" },
  },
});
