import React from "react";
import { Box, Container, Typography } from "@mui/material";
import { EXPERIENCE } from "../constants";
import TerminalHeading from "./TerminalHeading";

// Short, stable fake commit hash per role, so the list reads like `git log`.
const shortHash = (text) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0").slice(0, 7);
};

const Experience = () => {
  return (
    <Box id="experience" sx={{ py: { xs: 5, md: 6 } }}>
      <Container maxWidth="lg">
        <TerminalHeading command="git log --career --oneline" title="Experience" />
        <Box
          sx={{
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 1.5,
            bgcolor: "rgba(13, 15, 19, 0.9)",
          }}
        >
          {EXPERIENCE.map((job, index) => (
            <Box
              key={`${job.company}-${job.period}`}
              sx={{
                display: "flex",
                flexWrap: "wrap",
                columnGap: 3,
                rowGap: 0.5,
                p: { xs: 2.5, md: 3 },
                borderTop: index === 0 ? "none" : "1px solid",
                borderColor: "divider",
              }}
            >
              <Typography sx={{ color: "warning.main", minWidth: 80 }}>
                {shortHash(job.company + job.period)}
              </Typography>
              <Box sx={{ flex: "1 1 480px", minWidth: 0 }}>
                <Typography variant="h5" component="h3" sx={{ fontSize: "1.15rem", color: "text.primary" }}>
                  {job.role} @ {job.company}
                  {index === 0 && (
                    <Box component="span" sx={{ color: "text.secondary", fontWeight: 400 }}>
                      {" "}(HEAD -&gt; main)
                    </Box>
                  )}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1.5 }}>
                  {[job.period, job.location].filter(Boolean).join(" · ")}
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 0, listStyle: "none" }}>
                  {job.points.map((point) => (
                    <Typography
                      component="li"
                      variant="body1"
                      key={point}
                      sx={{ mb: 0.75, pl: 2.5, position: "relative", fontSize: "0.95rem" }}
                    >
                      <Box
                        component="span"
                        aria-hidden="true"
                        sx={{ position: "absolute", left: 0, color: "primary.main" }}
                      >
                        +
                      </Box>
                      {point}
                    </Typography>
                  ))}
                </Box>
                {job.tech?.length > 0 && (
                  <Typography sx={{ mt: 1.5, color: "primary.main", fontSize: "0.85rem" }}>
                    {job.tech.map((t) => `#${t.toLowerCase().replace(/\s+/g, "-")}`).join(" ")}
                  </Typography>
                )}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
