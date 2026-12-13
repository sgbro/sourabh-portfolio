import React from "react";
import { Box, Container, Typography, Card, CardContent, CardActions, Button, CardMedia } from "@mui/material";
import { Github, ExternalLink } from "lucide-react";
import { PROJECTS } from "../constants";
import TerminalHeading from "./TerminalHeading";

// "IntervueAI" -> "intervueai/", shown like a directory listing.
const toDirName = (title) => `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}/`;

const Projects = () => {
  return (
    <Box id="projects" sx={{ py: { xs: 5, md: 6 }, bgcolor: "transparent" }}>
      <Container maxWidth="lg">
        <TerminalHeading command="ls -la ./projects" title="Featured Projects" />
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: 3 }}>
          {PROJECTS.map((project) => (
              <Card
                key={project.title}
                elevation={0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  bgcolor: "background.paper",
                  transition: "border-color 0.2s, box-shadow 0.2s, transform 0.2s",
                  "&:hover": {
                    borderColor: "primary.main",
                    boxShadow: "0 0 0 1px rgba(57, 255, 136, 0.2), 0 0 28px rgba(57, 255, 136, 0.12)",
                    transform: "translateY(-4px)",
                  },
                  "&:hover img": { filter: "grayscale(0) brightness(0.9)" },
                }}
              >
                {project.image && (
                  <CardMedia
                    component="img"
                    height="160"
                    image={project.image}
                    alt={project.title}
                    sx={{
                      objectFit: "cover",
                      filter: "grayscale(1) brightness(0.6)",
                      transition: "filter 0.3s",
                      borderBottom: "1px solid",
                      borderColor: "divider",
                    }}
                  />
                )}
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography sx={{ color: "secondary.main", fontSize: "0.85rem", mb: 1 }}>
                    drwxr-xr-x
                  </Typography>
                  <Typography variant="h5" component="h3" sx={{ mb: 1.5, color: "text.primary" }}>
                    {toDirName(project.title)}
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 2.5 }}>
                    {project.description}
                  </Typography>
                  <Typography sx={{ color: "primary.main", fontSize: "0.85rem" }}>
                    {project.tags.map((tag) => `#${tag.toLowerCase().replace(/\s+/g, "-")}`).join(" ")}
                  </Typography>
                </CardContent>
                <CardActions sx={{ p: 3, pt: 0, gap: 1 }}>
                  <Button
                    size="small"
                    startIcon={<Github size={16} />}
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                  >
                    code
                  </Button>
                  <Button
                    size="small"
                    startIcon={<ExternalLink size={16} />}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                  >
                    demo
                  </Button>
                </CardActions>
              </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;
