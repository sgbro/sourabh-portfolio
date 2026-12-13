import React from "react";
import { Box, Container, Typography, IconButton } from "@mui/material";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

const SOCIALS = [
  { icon: Github, url: PERSONAL_INFO.socials.github, label: "GitHub" },
  { icon: Linkedin, url: PERSONAL_INFO.socials.linkedin, label: "LinkedIn" },
  { icon: Instagram, url: PERSONAL_INFO.socials.instagram, label: "Instagram" },
  { icon: Mail, url: PERSONAL_INFO.socials.email, label: "Email" },
];

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{ py: 5, bgcolor: "rgba(10, 11, 13, 0.9)", borderTop: "1px solid", borderColor: "divider" }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography variant="body2">
          $ echo &quot;let&apos;s build something&quot;
          <span className="terminal-cursor">█</span>
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          {SOCIALS.map((social) => (
            <IconButton
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              sx={{
                color: "text.secondary",
                transition: "color 0.2s",
                "&:hover": { color: "primary.main" },
              }}
            >
              <social.icon size={20} />
            </IconButton>
          ))}
        </Box>
        <Typography variant="body2" sx={{ width: "100%" }}>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
