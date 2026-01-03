import React from "react";
import { Box, Container, Typography, Grid, Paper, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import { SKILLS } from "../constants";

const Skills = () => {
  const theme = useTheme();

  return (
    <Box id="skills" sx={{ py: 10, position: "relative" }}>
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          sx={{
            textAlign: "center",
            mb: 2,
            background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            display: "inline-block",
            width: "100%",
          }}
        >
          Tech Stack
        </Typography>
        <Typography
          variant="body1"
          sx={{ textAlign: "center", color: "text.secondary", mb: 8 }}
        >
          Technologies I've been working with
        </Typography>

        <Grid container spacing={3}>
          {SKILLS.map((skill, index) => (
            <Grid item xs={6} sm={4} md={2} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    textAlign: "center",
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      transform: "translateY(-5px)",
                      background: "rgba(255, 255, 255, 0.05)",
                      borderColor: theme.palette.primary.main,
                      boxShadow: `0 0 20px -5px ${theme.palette.primary.main}40`,
                    },
                  }}
                >
                  <Typography
                    variant="h6"
                    sx={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    {skill.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {skill.category}
                  </Typography>
                </Paper>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
