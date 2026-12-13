import React, { useEffect, useState } from "react";
import { Box, Typography, Button, Container, IconButton } from "@mui/material";
import { Github, Linkedin, Mail, Instagram } from "lucide-react";
import { PERSONAL_INFO } from "../constants";

// Lines the hero types out one after another, then loops.
const TYPED_LINES = [
  PERSONAL_INFO.role.toLowerCase(),
  "building smart & scalable applications",
  "react · node.js · java · aws",
  PERSONAL_INFO.experience.toLowerCase(),
];

const TYPE_MS = 55;
const DELETE_MS = 30;
const HOLD_MS = 1600;

// Types and deletes each line in turn. With reduced motion, shows the first line.
const useTypedText = (lines) => {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [reduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (reduceMotion) return undefined;
    const full = lines[lineIndex];
    let delay = deleting ? DELETE_MS : TYPE_MS;
    if (!deleting && text === full) delay = HOLD_MS;

    const id = setTimeout(() => {
      if (!deleting && text === full) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setLineIndex((i) => (i + 1) % lines.length);
      } else {
        setText(full.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, lineIndex, lines, reduceMotion]);

  return reduceMotion ? lines[0] : text;
};

const SOCIALS = [
  { icon: Github, url: PERSONAL_INFO.socials.github, label: "GitHub" },
  { icon: Linkedin, url: PERSONAL_INFO.socials.linkedin, label: "LinkedIn" },
  { icon: Mail, url: PERSONAL_INFO.socials.email, label: "Email" },
  { icon: Instagram, url: PERSONAL_INFO.socials.instagram, label: "Instagram" },
];

const Hero = () => {
  const typed = useTypedText(TYPED_LINES);

  return (
    <Box
      id="hero"
      sx={{
        minHeight: { xs: "auto", md: "80vh" },
        display: "flex",
        alignItems: "center",
        pt: { xs: 14, md: 10 },
        pb: { xs: 5, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        <Typography sx={{ color: "text.secondary", mb: 2.5 }}>
          <Box component="span" sx={{ color: "primary.main" }}>sourabh@sudo-sourabh</Box>:
          <Box component="span" sx={{ color: "secondary.main" }}>~</Box>$ whoami
        </Typography>

        <Typography
          variant="h1"
          sx={{
            mb: 2.5,
            fontSize: { xs: "2.75rem", sm: "4rem", md: "5rem" },
            color: "text.primary",
          }}
        >
          {PERSONAL_INFO.name}
        </Typography>

        <Typography
          sx={{
            mb: 3,
            fontSize: { xs: "1.1rem", md: "1.4rem" },
            color: "#c9d1d9",
            minHeight: "1.6em",
          }}
          aria-label={TYPED_LINES.join(", ")}
        >
          <span aria-hidden="true">
            &gt; {typed}
            <span className="terminal-cursor">█</span>
          </span>
        </Typography>

        <Typography
          sx={{ mb: 5, maxWidth: "62ch", color: "text.secondary" }}
        >
          {"// "}{PERSONAL_INFO.description}
        </Typography>

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button variant="contained" href="#projects" sx={{ px: 3, minHeight: 48 }}>
            $ ls ./projects
          </Button>
          <Button variant="outlined" href="#contact" sx={{ px: 3, minHeight: 48 }}>
            $ ./contact --me
          </Button>
        </Box>

        <Box sx={{ mt: 6, display: "flex", gap: 1.5, flexWrap: "wrap" }}>
          {SOCIALS.map((social) => (
            <IconButton
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              sx={{
                color: "text.secondary",
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 1,
                bgcolor: "rgba(13, 15, 19, 0.8)",
                transition: "all 0.2s",
                "&:hover": {
                  color: "primary.main",
                  borderColor: "primary.main",
                  bgcolor: "rgba(13, 15, 19, 0.8)",
                  boxShadow: "0 0 16px rgba(57, 255, 136, 0.2)",
                },
              }}
            >
              <social.icon size={20} />
            </IconButton>
          ))}
        </Box>

        <Box
          sx={{
            mt: 5,
            display: "flex",
            flexWrap: "wrap",
            columnGap: 3,
            rowGap: 1,
            fontSize: "0.85rem",
            color: "text.secondary",
          }}
        >
          <span>
            <Box component="span" sx={{ color: "primary.main" }}>●</Box> status: shipping
          </span>
          <span>github: sgbro</span>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
