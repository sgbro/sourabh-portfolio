import React from "react";
import { Box, Container, Typography, Grid, Paper } from "@mui/material";
import { SKILLS } from "../constants";

const Skills = () => {
  return (
    <Box id="skills" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 6, textAlign: "center", fontWeight: 700 }}>
          Skills
        </Typography>
        <Grid container spacing={3} justifyContent="center">
          {SKILLS.map((skill) => (
            <Grid item key={skill.name}>
              <Paper
                elevation={0}
                sx={{
                    px: 4,
                    py: 2,
                    borderRadius: "9999px",
                    border: "1px solid", 
                    borderColor: "divider",
                    transition: "all 0.3s",
                    bgcolor: "white",
                    "&:hover": { 
                        borderColor: "black", 
                        transform: "translateY(-4px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
                    }
                }}
              >
                <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {skill.name.toUpperCase()}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
