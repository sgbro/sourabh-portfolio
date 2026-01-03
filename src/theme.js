import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#a855f7", // Purple
    },
    secondary: {
      main: "#6366f1", // Indigo
    },
    background: {
      default: "#030014", // Deep void like background
      paper: "rgba(255, 255, 255, 0.05)", // Glass effect base
    },
    text: {
      primary: "#f3f3f3",
      secondary: "#b4b4b4",
    },
  },
  typography: {
    fontFamily: '"Outfit", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    body1: {
      fontSize: "1.1rem",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarColor: "#2c243b #090325",
          "&::-webkit-scrollbar, & *::-webkit-scrollbar": {
            backgroundColor: "#090325",
            width: "8px",
          },
          "&::-webkit-scrollbar-thumb, & *::-webkit-scrollbar-thumb": {
            borderRadius: 8,
            backgroundColor: "#2c243b",
            minHeight: 24,
            border: "2px solid #090325",
          },
          "&::-webkit-scrollbar-thumb:focus, & *::-webkit-scrollbar-thumb:focus": {
            backgroundColor: "#a855f7",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: 8,
          fontWeight: 600,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none", // Prevent default lighten overlay in dark mode
        },
      },
    },
  },
});

export default theme;
