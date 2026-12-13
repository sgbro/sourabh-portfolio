import React from "react";
import { Box, Typography } from "@mui/material";

// Section heading styled as a shell command followed by the section title,
// e.g. "$ ls -la ./projects" above "Featured Projects".
const TerminalHeading = ({ command, title }) => (
  <Box sx={{ mb: 5 }}>
    <Typography
      component="p"
      sx={{ color: "text.secondary", fontSize: "0.95rem", mb: 1 }}
    >
      <Box component="span" sx={{ color: "primary.main" }}>$</Box> {command}
    </Typography>
    <Typography variant="h2" sx={{ color: "text.primary" }}>
      {title}
    </Typography>
  </Box>
);

export default TerminalHeading;
