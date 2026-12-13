import React from "react";
import { Box, Container } from "@mui/material";
import { SKILLS } from "../constants";
import TerminalHeading from "./TerminalHeading";

const Skills = () => {
  return (
    <Box id="skills" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <TerminalHeading command="cat skills.txt" title="Skills" />
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
          {SKILLS.map((skill) => (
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
      </Container>
    </Box>
  );
};

export default Skills;
