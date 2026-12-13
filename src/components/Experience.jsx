import React from "react";
import { Box, Container, Typography, Chip, Stack } from "@mui/material";
import { EXPERIENCE } from "../constants";

const Experience = () => {
  return (
    <Box id="experience" sx={{ py: 10 }}>
      <Container maxWidth="md">
        <Typography variant="h2" sx={{ mb: 6, textAlign: "center", fontWeight: 700 }}>
          Experience
        </Typography>
        <Box sx={{ position: "relative", pl: { xs: 3, md: 4 } }}>
          <Box
            sx={{
              position: "absolute",
              left: 6,
              top: 8,
              bottom: 8,
              width: 2,
              bgcolor: "divider",
            }}
          />
          <Stack spacing={5}>
            {EXPERIENCE.map((job) => (
              <Box key={`${job.company}-${job.period}`} sx={{ position: "relative" }}>
                <Box
                  sx={{
                    position: "absolute",
                    left: { xs: -23, md: -31 },
                    top: 8,
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                  }}
                />
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                  {job.role}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {job.company}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                  {[job.period, job.location].filter(Boolean).join(" · ")}
                </Typography>
                <Box component="ul" sx={{ m: 0, pl: 2.5, color: "text.secondary" }}>
                  {job.points.map((point) => (
                    <Typography component="li" variant="body1" key={point} sx={{ mb: 0.5, lineHeight: 1.7 }}>
                      {point}
                    </Typography>
                  ))}
                </Box>
                {job.tech?.length > 0 && (
                  <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mt: 1.5 }}>
                    {job.tech.map((t) => (
                      <Chip key={t} label={t} size="small" sx={{ borderRadius: "6px", fontWeight: 500 }} />
                    ))}
                  </Box>
                )}
              </Box>
            ))}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
