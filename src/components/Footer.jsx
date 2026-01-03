import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 4,
        textAlign: "center",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        background: "#030014",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} Abhishek Ganvir. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
