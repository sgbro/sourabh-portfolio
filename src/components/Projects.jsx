import React from "react";
import { Box, Container, Typography, Grid, Card, CardContent, CardActions, Button, Chip, CardMedia } from "@mui/material";
import { Github, ExternalLink } from "lucide-react";
import { PROJECTS } from "../constants";

const Projects = () => {
  return (
    <Box id="projects" sx={{ py: 10, bgcolor: "transparent" }}>
      <Container maxWidth="lg">
        <Typography variant="h2" sx={{ mb: 6, textAlign: "center", fontWeight: 700 }}>
          Featured Projects
        </Typography>
        <Grid container spacing={4}>
          {PROJECTS.map((project, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                elevation={0}
                sx={{ 
                    height: "100%", 
                    display: "flex", 
                    flexDirection: "column", 
                    borderRadius: 4,
                    border: "1px solid",
                    borderColor: "divider",
                    transition: "all 0.3s",
                    "&:hover": {
                        transform: "translateY(-8px)",
                        boxShadow: "0 12px 24px rgba(0,0,0,0.05)"
                    }
                }}
              >
                {project.image && (
                    <CardMedia
                        component="img"
                        height="200"
                        image={project.image}
                        alt={project.title}
                        sx={{ objectFit: "cover" }}
                    />
                )}
                <CardContent sx={{ flexGrow: 1, p: 3 }}>
                  <Typography variant="h5" component="div" gutterBottom sx={{ fontWeight: 700 }}>
                    {project.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                    {project.description}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2 }}>
                    {project.tags.map((tag) => (
                      <Chip 
                        key={tag} 
                        label={tag} 
                        size="small" 
                        sx={{ 
                            bgcolor: "rgba(0,0,0,0.05)", 
                            fontWeight: 500,
                            borderRadius: "6px"
                        }} 
                      />
                    ))}
                  </Box>
                </CardContent>
                <CardActions sx={{ p: 3, pt: 0 }}>
                  {project.github && (
                  <Button 
                    size="small" 
                    startIcon={<Github size={16} />}
                    href={project.github}
                    target="_blank"
                    sx={{ color: "text.primary" }}
                  >
                    Code
                  </Button>
                  )}
                  {project.link && (
                  <Button 
                    size="small" 
                    startIcon={<ExternalLink size={16} />}
                     href={project.link}
                     target="_blank"
                     sx={{ color: "text.primary" }}
                  >
                    Demo
                  </Button>
                  )}
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Projects;
