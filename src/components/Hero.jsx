import React from "react";
import { Box, Typography, Button, Container, Grid, IconButton, useTheme } from "@mui/material";
import { ArrowRight, Download, Github, Linkedin, Mail, Instagram } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

const Hero = () => {
  const theme = useTheme();

  return (
    <Box
      id="hero"
      sx={{
        minHeight: "90vh", // Slightly shorter for a cleaner look
        display: "flex",
        alignItems: "center",
        pt: { xs: 10, md: 0 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle Blue Glow (Ambient Light) - reduced intensity */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "40vw",
          height: "40vw",
          background: "radial-gradient(circle, rgba(37,99,235,0.08) 0%, rgba(255,255,255,0) 70%)",
          filter: "blur(60px)",
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={6} alignItems="center">
          <Grid item xs={12} md={8}>
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: "primary.main",
                  fontWeight: 700,
                  mb: 3,
                  letterSpacing: 3,
                  fontSize: "0.8rem",
                  opacity: 0.8,
                }}
              >
                HELLO, I AM {PERSONAL_INFO.name.toUpperCase()}
              </Typography>
              <Typography
                variant="h1"
                sx={{
                  mb: 3,
                  fontSize: { xs: "3rem", md: "5.5rem" },
                  color: "#000000",
                  letterSpacing: "-0.03em",
                }}
              >
                Building the <br />
                <span className="text-gradient">Digital Future.</span>
              </Typography>
              <Typography
                variant="body1"
                sx={{ 
                  mb: 5, 
                  maxWidth: "600px", 
                  fontSize: "1.25rem",
                  color: "text.secondary",
                  fontWeight: 400
                }}
              >
                {PERSONAL_INFO.description}
              </Typography>

              <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                <Button
                  variant="contained"
                  endIcon={<ArrowRight size={18} />}
                  href="#projects"
                  sx={{ py: 1.5, px: 4,  fontSize: "1rem" }}
                >
                  View Work
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<Download size={18} />}
                  sx={{
                    py: 1.5,
                    px: 4,
                    fontSize: "1rem",
                    background: "white",
                  }}
                >
                  Resume
                </Button>
              </Box>

              <Box sx={{ mt: 8, display: "flex", gap: 3 }}>
                {[
                  { icon: Github, url: PERSONAL_INFO.socials.github },
                  { icon: Linkedin, url: PERSONAL_INFO.socials.linkedin },
                  { icon: Mail, url: PERSONAL_INFO.socials.email },
                  { icon: Instagram, url: PERSONAL_INFO.socials.instagram }
                ].map((social, idx) => (
                  <IconButton
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      color: "text.primary",
                      border: "1px solid #e5e7eb",
                      transition: "all 0.2s",
                      "&:hover": {
                        borderColor: "#000000",
                        background: "transparent",
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    <social.icon size={20} />
                  </IconButton>
                ))}
              </Box>
            </Box>
          </Grid>

          {/* Optional: Minimalist visual element on rights side (if desired), otherwise left clean */}
          <Grid item xs={12} md={4} sx={{ display: { xs: "none", md: "block" } }}>
             {/* Can place a profile picture or a 3D spline object here later. 
                 For now, keeping it clean to match reference style. */}
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Hero;
