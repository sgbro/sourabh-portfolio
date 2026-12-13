import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { PERSONAL_INFO } from "../constants";
import TerminalHeading from "./TerminalHeading";

const About = () => {
  return (
    <Box id="about" sx={{ py: { xs: 5, md: 6 }, bgcolor: "transparent" }}>
      <Container maxWidth="lg">
        <TerminalHeading command="cat about.md" title="About Me" />
        <Box
          sx={{
            maxWidth: "80ch",
            p: { xs: 3, md: 4 },
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1.5,
            bgcolor: "rgba(13, 15, 19, 0.9)",
          }}
        >
          {PERSONAL_INFO.about.map((paragraph) => (
            <Typography key={paragraph} variant="body1" sx={{ mb: 2.5 }}>
              {paragraph}
            </Typography>
          ))}
          <Typography component="div" variant="body2" sx={{ display: "grid", gap: 0.5 }}>
            <span>
              <Box component="span" sx={{ color: "primary.main" }}>role</Box>: {PERSONAL_INFO.role}
            </span>
            <span>
              <Box component="span" sx={{ color: "primary.main" }}>experience</Box>: {PERSONAL_INFO.experience}
            </span>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default About;
