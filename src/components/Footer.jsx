import React from "react";
import { Box, Container, Typography, IconButton } from "@mui/material";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

const Footer = () => {
  return (
    <Box sx={{ py: 6, bgcolor: "transparent", borderTop: "1px solid", borderColor: "divider" }}>
      <Container maxWidth="lg" sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
        <Box sx={{ display: "flex", gap: 2 }}>
            {[
                { icon: Github, url: PERSONAL_INFO.socials.github },
                { icon: Linkedin, url: PERSONAL_INFO.socials.linkedin },
                { icon: Instagram, url: PERSONAL_INFO.socials.instagram },
                { icon: Mail, url: PERSONAL_INFO.socials.email }
            ].map((social, idx) => (
                <IconButton 
                    key={idx} 
                    href={social.url} 
                    target="_blank"
                    sx={{ 
                        color: "text.secondary",
                        transition: "color 0.2s",
                        "&:hover": { color: "primary.main" }
                    }}
                >
                    <social.icon size={20} />
                </IconButton>
            ))}
        </Box>
        <Typography variant="body2" color="text.secondary">
          © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
