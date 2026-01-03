import React from "react";
import { Box, Container, Typography, useTheme } from "@mui/material";
import { motion } from "framer-motion";

const Experience = () => {
  const theme = useTheme();

  const experiences = [
    {
      year: "2024 - Present",
      role: "Full Stack Developer",
      company: "Freelance",
      description: "Building modern web applications for various clients using React and Node.js."
    },
    {
      year: "2021 - 2024",
      role: "Student / Learner",
      company: "Self-taught",
      description: "Deep dive into web technologies, data structures, and algorithms."
    }
  ];

  return (
    <Box id="experience" sx={{ py: 10 }}>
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
          Experience
        </Typography>
        
        <Box sx={{ maxWidth: 800, mx: "auto", mt: 8 }}>
          {experiences.map((exp, index) => (
             <Box key={index} sx={{ position: "relative", mb: 8, pl: 4, borderLeft: `2px solid ${theme.palette.primary.main}40` }}>
                <Box
                  sx={{
                    position: "absolute",
                    left: -8,
                    top: 0,
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    content: '""',
                    background: theme.palette.primary.main,
                    boxShadow: `0 0 10px ${theme.palette.primary.main}`
                  }}
                />
                <motion.div
                   initial={{ opacity: 0, x: 20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   transition={{ duration: 0.5, delay: index * 0.2 }}
                   viewport={{ once: true }}
                >
                   <Typography variant="h6" color="primary.main" sx={{ mb: 1 }}>{exp.year}</Typography>
                   <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>{exp.role}</Typography>
                   <Typography variant="subtitle1" color="text.secondary" sx={{ mb: 2 }}>{exp.company}</Typography>
                   <Typography variant="body1" color="text.secondary">{exp.description}</Typography>
                </motion.div>
             </Box>
          ))}
        </Box>
       </Container>
    </Box>
  );
};

export default Experience;
