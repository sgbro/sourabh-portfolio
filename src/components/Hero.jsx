import React from "react";
import { Box, Container, Typography, Button, IconButton, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../constants";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import EmailIcon from '@mui/icons-material/Email';

const Hero = () => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        pt: 10,
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: "50%",
          height: "50%",
          background: `radial-gradient(circle, ${theme.palette.primary.main}20 0%, transparent 70%)`,
          filter: "blur(60px)",
          zIndex: 0,
        },
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: "-20%",
          right: "-10%",
          width: "50%",
          height: "50%",
          background: `radial-gradient(circle, ${theme.palette.secondary.main}20 0%, transparent 70%)`,
          filter: "blur(60px)",
          zIndex: 0,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <motion.div
           initial={{ opacity: 0, y: 50 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h6"
            sx={{
              color: "primary.main",
              fontWeight: 600,
              mb: 2,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Welcome to my portfolio
          </Typography>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: "2.5rem", md: "4.5rem" },
              mb: 2,
              lineHeight: 1.1,
            }}
          >
            Hi, I'm{" "}
            <Box
              component="span"
              sx={{
                background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {PERSONAL_INFO.name}
            </Box>
          </Typography>
          <Typography
             variant="h2"
             sx={{
                fontSize: { xs: "1.5rem", md: "2.5rem" },
                color: "text.secondary",
                mb: 4,
                fontWeight: 500
             }}
          >
            {PERSONAL_INFO.role}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              maxWidth: "600px",
              color: "text.secondary",
              mb: 6,
              fontSize: "1.1rem",
              lineHeight: 1.8,
            }}
          >
            {PERSONAL_INFO.description}
          </Typography>

          <Box sx={{ display: "flex", gap: 2, mb: 6 }}>
             <IconButton 
               href={PERSONAL_INFO.socials.github} 
               target="_blank"
               sx={{ 
                 color: "white", 
                 border: "1px solid rgba(255,255,255,0.1)",
                 "&:hover": { color: "primary.main", borderColor: "primary.main" } 
               }}
             >
                <GitHubIcon fontSize="large" />
             </IconButton>
             <IconButton 
               href={PERSONAL_INFO.socials.linkedin} 
               target="_blank"
               sx={{ 
                 color: "white", 
                 border: "1px solid rgba(255,255,255,0.1)",
                 "&:hover": { color: "primary.main", borderColor: "primary.main" } 
               }}
             >
                <LinkedInIcon fontSize="large" />
             </IconButton>
             <IconButton 
               href={PERSONAL_INFO.socials.instagram} 
               target="_blank"
               sx={{ 
                 color: "white", 
                 border: "1px solid rgba(255,255,255,0.1)",
                 "&:hover": { color: "primary.main", borderColor: "primary.main" } 
               }}
             >
                <InstagramIcon fontSize="large" />
             </IconButton>
             <IconButton 
               href={PERSONAL_INFO.socials.email} 
               sx={{ 
                 color: "white", 
                 border: "1px solid rgba(255,255,255,0.1)",
                 "&:hover": { color: "primary.main", borderColor: "primary.main" } 
               }}
             >
                <EmailIcon fontSize="large" />
             </IconButton>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Hero;
