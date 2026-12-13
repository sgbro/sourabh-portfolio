import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { SKILLS, SKILL_CATEGORIES } from "../constants";
import TerminalHeading from "./TerminalHeading";

// "Backend & Cloud" -> "backend-and-cloud", shown like a config section key.
const toKey = (category) => category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-");

const Skills = () => {
  return (
    <Box id="skills" sx={{ py: { xs: 5, md: 6 } }}>
      <Container maxWidth="lg">
        <TerminalHeading command="cat skills.yaml" title="Skills" />
        <Box sx={{ display: "grid", gap: 3 }}>
          {SKILL_CATEGORIES.map((category) => (
            <Box key={category}>
              <Typography component="h3" sx={{ color: "secondary.main", fontSize: "0.95rem", mb: 1.5 }}>
                {toKey(category)}:
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
                {SKILLS.filter((skill) => skill.category === category).map((skill) => (
                  <Box
                    key={skill.name}
                    sx={{
                      px: 2,
                      py: 1,
                      border: "1px solid",
                      borderColor: "divider",
                      borderRadius: 1,
                      bgcolor: "background.paper",
                      color: "#c9d1d9",
                      fontSize: "0.95rem",
                      transition: "all 0.2s",
                      "&:hover": {
                        borderColor: "primary.main",
                        color: "primary.main",
                        boxShadow: "0 0 16px rgba(57, 255, 136, 0.15)",
                      },
                    }}
                  >
                    <Box component="span" sx={{ color: "text.secondary" }}>#</Box>
                    {skill.name.toLowerCase()}
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Skills;
