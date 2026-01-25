import React from "react";
import { Box, Container, Typography } from "@mui/material";

const Experience = () => {
  return (
    <Box id="experience" sx={{ py: 10 }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 6, textAlign: "center" }}>
          Experience
        </Typography>
        <Typography variant="body1" sx={{ textAlign: "center", color: "text.secondary" }}>
          Coming soon...
        </Typography>
      </Container>
    </Box>
  );
};

export default Experience;
