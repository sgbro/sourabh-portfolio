import { createTheme, responsiveFontSizes } from "@mui/material/styles";

let theme = createTheme({
  palette: {
    mode: "light", // Switched to Light Mode
    primary: {
      main: "#000000", // Black for primary actions/buttons
      light: "#333333",
      dark: "#000000",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#2563eb", // Subtle Blue (like the reference site glow/links)
      light: "#60a5fa",
      dark: "#1d4ed8",
      contrastText: "#ffffff",
    },
    background: {
      default: "#ffffff", // Pure White background
      paper: "#fafafa", // Very slight off-white for cards
    },
    text: {
      primary: "#000000", // Black text
      secondary: "#666666", // Dark Gray for subtitles
    },
    divider: "rgba(0, 0, 0, 0.08)",
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    h1: {
      fontWeight: 800,
      letterSpacing: "-0.02em",
      color: "#000000",
      lineHeight: 1.1,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.01em",
      color: "#000000",
    },
    h3: {
      fontWeight: 700,
      color: "#000000",
    },
    h4: {
      fontWeight: 600,
      color: "#000000",
    },
    h5: {
      fontWeight: 600,
      color: "#000000",
    },
    h6: {
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.1em",
      fontSize: "0.875rem",
    },
    button: {
      fontWeight: 600,
      letterSpacing: "0.02em",
      textTransform: "none", // Modern casing
    },
    body1: {
      fontSize: "1.1rem",
      lineHeight: 1.7,
      color: "#4b5563", // Tailwind-like gray-600
    },
    body2: {
      lineHeight: 1.6,
      color: "#6b7280", // Tailwind-like gray-500
    },
  },
  shape: {
    borderRadius: 12, // Slightly sharper, modern corners
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "9999px", // Pill shaped buttons like the reference
          padding: "10px 24px",
          boxShadow: "none",
          "&:hover": {
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            transform: "translateY(-1px)",
          },
        },
        contained: {
          backgroundColor: "#000000",
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#222222",
          },
        },
        outlined: {
          borderColor: "#e5e7eb",
          color: "#000000",
          "&:hover": {
            borderColor: "#000000",
            backgroundColor: "transparent",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "0 1px 3px rgba(0,0,0,0.05)", // Very subtle shadows
          border: "1px solid #f3f4f6", // Light border
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "xl",
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
