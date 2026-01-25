import React from "react";
import { Box, Container, Typography, Button, TextField, Grid } from "@mui/material";
import { Send } from "lucide-react";

const Contact = () => {
  return (
    <Box id="contact" sx={{ py: 10, bgcolor: "background.paper" }}>
      <Container maxWidth="md">
        <Typography variant="h2" sx={{ mb: 2, textAlign: "center" }}>
          Get In Touch
        </Typography>
        <Typography variant="body1" sx={{ mb: 6, textAlign: "center", color: "text.secondary" }}>
            Have a project in mind or want to collaborate? Feel free to reach out!
        </Typography>
        
        <Box component="form" noValidate autoComplete="off">
            <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Name" variant="outlined" />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <TextField fullWidth label="Email" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                    <TextField fullWidth label="Message" multiline rows={4} variant="outlined" />
                </Grid>
                <Grid item xs={12} sx={{ textAlign: "center" }}>
                    <Button variant="contained" endIcon={<Send size={18} />} size="large">
                        Send Message
                    </Button>
                </Grid>
            </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
