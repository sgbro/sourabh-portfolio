import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { PERSONAL_INFO } from "../constants";

const About = () => {
  return (
    <Box id="about" sx={{ py: 10, bgcolor: "transparent" }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 4, textAlign: "center", fontWeight: 700 }}>
          About Me
        </Typography>
        <Typography 
            variant="body1" 
            sx={{ 
                textAlign: "center", 
                maxWidth: "800px", 
                mx: "auto", 
                color: "text.secondary",
                fontSize: "1.125rem",
                lineHeight: 1.8
            }}
        >
          {PERSONAL_INFO.about.map((paragraph) => (
            <React.Fragment key={paragraph}>
              {paragraph}
              <br /><br />
            </React.Fragment>
          ))}
          Current Role: {PERSONAL_INFO.role}
          <br />
          Experience: {PERSONAL_INFO.experience}
        </Typography>
      </Container>
    </Box>
  );
};

export default About;
