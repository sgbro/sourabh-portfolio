import React from "react";
import { Box, Container, Typography, Grid, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { PERSONAL_INFO } from "../constants";

const About = () => {
  const theme = useTheme();

  return (
    <Box id="about" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1507238691140-d94cf48a2154?auto=format&fit=crop&q=80&w=1000" // Placeholder for personal image
                alt="Profile"
                sx={{
                  width: "100%",
                  borderRadius: 4,
                  boxShadow: `0 0 50px -10px ${theme.palette.primary.main}50`,
                  border: `1px solid ${theme.palette.primary.main}40`,
                }}
              />
            </motion.div>
          </Grid>
          <Grid item xs={12} md={6}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Typography
                variant="h2"
                sx={{
                  mb: 3,
                  background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "inline-block",
                }}
              >
                About Me
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
                {PERSONAL_INFO.description}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ fontSize: "1.1rem", lineHeight: 1.8 }}>
                I have over {PERSONAL_INFO.experience} where I have honed my skills in various technologies.
                My journey is driven by a passion for creating impactful digital experiences and a continuous desire to learn and adapt to new challenges in the tech world.
              </Typography>
            </motion.div>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
