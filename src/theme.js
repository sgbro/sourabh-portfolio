import { createTheme, responsiveFontSizes } from "@mui/material/styles";

// Terminal / IDE theme: near-black background, monospace type, one neon accent.
export const ACCENT = "#39ff88";
const MONO = "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

let theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: ACCENT,
      light: "#8dffbc",
      dark: "#1fd16a",
      contrastText: "#0a0b0d",
    },
    secondary: {
      main: "#79c0ff", // blue used for "paths" in prompts
      contrastText: "#0a0b0d",
    },
    warning: {
      main: "#e3b341", // yellow used for commit hashes
    },
    background: {
      default: "#0a0b0d",
      paper: "#0d0f13",
    },
    text: {
      primary: "#f0f3f6",
      secondary: "#8b949e",
    },
    divider: "#1c2028",
  },
  typography: {
    fontFamily: MONO,
    h1: {
      fontWeight: 800,
      letterSpacing: "-0.03em",
      lineHeight: 1.05,
    },
    h2: {
      fontWeight: 700,
      letterSpacing: "-0.02em",
    },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: {
      fontWeight: 600,
      letterSpacing: "0.04em",
      fontSize: "0.875rem",
    },
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.7,
      color: "#c9d1d9",
    },
    body2: {
      lineHeight: 1.6,
      color: "#8b949e",
    },
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          padding: "10px 20px",
          boxShadow: "none",
          "&:hover": { boxShadow: "none" },
        },
        contained: {
          "&:hover": {
            backgroundColor: "#8dffbc",
            boxShadow: `0 0 24px ${ACCENT}44`,
          },
        },
        outlined: {
          borderColor: "#2d333b",
          color: "#c9d1d9",
          "&:hover": {
            borderColor: ACCENT,
            color: ACCENT,
            backgroundColor: "transparent",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          boxShadow: "none",
          border: "1px solid #1c2028",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          backgroundColor: "transparent",
          border: "1px solid #1c2028",
          color: ACCENT,
          fontWeight: 500,
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: "lg",
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
