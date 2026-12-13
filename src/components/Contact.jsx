import React, { useState } from "react";
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  TextField, 
  Stack, 
  InputAdornment, 
  Paper,
  IconButton,
  Tooltip,
  Snackbar,
  Alert,
  CircularProgress,
  useTheme 
} from "@mui/material";
import { motion } from "framer-motion";
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import MessageOutlinedIcon from '@mui/icons-material/MessageOutlined';
import SendIcon from '@mui/icons-material/Send';
import ShareIcon from '@mui/icons-material/Share';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { PERSONAL_INFO } from "../constants";

// Vercel serverless function in api/contact.js, which sends mail via Resend.
// VITE_CONTACT_ENDPOINT can override it (for example to test against another backend).
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || "/api/contact";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { name: "", email: "", message: "", _gotcha: "" };

const validate = ({ name, email, message }) => {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!email.trim()) errors.email = "Please enter your email.";
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = "That email doesn't look right.";
  if (!message.trim()) errors.message = "Please write a message.";
  else if (message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
};

const MotionDiv = motion.div;

const Contact = () => {
  const theme = useTheme();
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending
  const [toast, setToast] = useState(null); // { severity, text }

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
      _gotcha: form._gotcha, // honeypot, checked by the server
    };

    setStatus("sending");
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      setForm(EMPTY_FORM);
      setToast({ severity: "success", text: "Thanks! Your message has been sent. I'll get back to you soon." });
    } catch {
      setToast({ severity: "error", text: "Sorry, your message couldn't be sent. Please try again or email me directly." });
    } finally {
      setStatus("idle");
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `${PERSONAL_INFO.name} | ${PERSONAL_INFO.role}`,
      text: `Check out ${PERSONAL_INFO.name}'s portfolio`,
      url: window.location.origin + window.location.pathname,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err?.name !== "AbortError") setToast({ severity: "error", text: "Couldn't open the share menu." });
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(shareData.url);
      setToast({ severity: "success", text: "Link copied to clipboard." });
    } catch {
      setToast({ severity: "error", text: "Couldn't copy the link." });
    }
  };

  const sending = status === "sending";

  const socialLinks = [
    {
      name: "Let's Connect",
      platform: "on LinkedIn",
      icon: <LinkedInIcon />,
      color: "#0077b5",
      link: PERSONAL_INFO.socials.linkedin,
    },
    {
      name: "Instagram",
      platform: PERSONAL_INFO.socials.instagramHandle,
      icon: <InstagramIcon />,
      color: "#E1306C",
      link: PERSONAL_INFO.socials.instagram,
    },
    {
      name: "Github",
      platform: "@sgbro",
      icon: <GitHubIcon />,
      color: "#333",
      link: PERSONAL_INFO.socials.github,
    },
  ];

  const inputStyles = {
    "& .MuiOutlinedInput-root": {
      backgroundColor: "rgba(255, 255, 255, 0.03)",
      borderRadius: "12px",
      color: "text.primary",
      transition: "all 0.3s ease",
      "& fieldset": {
        borderColor: "rgba(255, 255, 255, 0.1)",
      },
      "&:hover fieldset": {
        borderColor: "rgba(255, 255, 255, 0.2)",
      },
      "&.Mui-focused fieldset": {
        borderColor: theme.palette.primary.main,
      },
      "&:hover": {
        backgroundColor: "rgba(255, 255, 255, 0.05)",
      },
    },
    "& .MuiInputLabel-root": {
      color: "text.secondary",
    },
    "& .MuiInputAdornment-root": {
      color: "text.secondary",
    },
  };

  return (
    <Box id="contact" sx={{ py: 10, position: "relative", overflow: "hidden" }}>
      {/* Background Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          background: `radial-gradient(circle, ${theme.palette.primary.main}15 0%, transparent 70%)`,
          filter: "blur(60px)",
          zIndex: 0,
        }}
      />

      <Container maxWidth="sm" sx={{ position: "relative", zIndex: 1 }}>
        <MotionDiv
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           viewport={{ once: true }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: "24px",
              background: "transparent",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              overflow: "hidden",
            }}
          >
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 700,
                    fontSize: "2rem",
                    color: "text.primary",
                    mb: 1,
                  }}
                >
                  Get in Touch
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.95rem" }}>
                  Have something to discuss? Send me a message and let's talk.
                </Typography>
              </Box>
              <Tooltip title="Share this portfolio">
                <IconButton
                  onClick={handleShare}
                  aria-label="Share this portfolio"
                  sx={{ color: "text.secondary", "&:hover": { color: "primary.main" } }}
                >
                  <ShareIcon sx={{ fontSize: 24 }} />
                </IconButton>
              </Tooltip>
            </Box>

            <Box component="form" noValidate autoComplete="off" onSubmit={handleSubmit} sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2.5 }}>
              {/* Honeypot for bots, hidden from people and screen readers */}
              <Box
                component="input"
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={form._gotcha}
                onChange={handleChange("_gotcha")}
                sx={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
              />
              <TextField 
                fullWidth 
                name="name"
                placeholder="Your Name" 
                inputProps={{ "aria-label": "Your name", maxLength: 100 }}
                value={form.name}
                onChange={handleChange("name")}
                error={Boolean(errors.name)}
                helperText={errors.name}
                disabled={sending}
                variant="outlined" 
                sx={inputStyles}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField 
                fullWidth 
                name="email"
                type="email"
                placeholder="Your Email" 
                inputProps={{ "aria-label": "Your email", maxLength: 200 }}
                value={form.email}
                onChange={handleChange("email")}
                error={Boolean(errors.email)}
                helperText={errors.email}
                disabled={sending}
                variant="outlined" 
                sx={inputStyles}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField 
                fullWidth 
                name="message"
                placeholder="Your Message" 
                inputProps={{ "aria-label": "Your message", maxLength: 5000 }}
                value={form.message}
                onChange={handleChange("message")}
                error={Boolean(errors.message)}
                helperText={errors.message}
                disabled={sending}
                multiline 
                rows={4} 
                variant="outlined" 
                sx={inputStyles}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start" sx={{ alignSelf: "flex-start", mt: 1 }}>
                      <MessageOutlinedIcon />
                    </InputAdornment>
                  ),
                }}
              />
              
              <Button 
                type="submit"
                variant="contained" 
                size="large"
                disabled={sending}
                endIcon={sending ? <CircularProgress size={18} color="inherit" /> : <SendIcon />}
                sx={{
                  mt: 1,
                  background: "#000",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  height: "50px",
                  fontSize: "1rem",
                  textTransform: "none",
                  boxShadow: "none",
                  "&:hover": {
                    background: "#111",
                    borderColor: "rgba(255, 255, 255, 0.3)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
                  },
                  "&.Mui-disabled": {
                    background: "#333",
                    color: "#fff",
                  },
                }}
              >
                {sending ? "Sending..." : "Send Message"}
              </Button>
            </Box>

            <Box sx={{ mt: 5 }}>
              {/* Divider Heading */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
                 <Box sx={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: 24, height: 24 }}>
                    <Box 
                      sx={{ 
                        width: 12, 
                        height: 12, 
                        borderRadius: "50%", 
                        bgcolor: theme.palette.primary.light,
                        zIndex: 1
                      }} 
                    />
                    <MotionDiv
                      animate={{ scale: [1, 3], opacity: [0.5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        width: "50%",
                        height: "50%",
                        borderRadius: "50%",
                        background: theme.palette.primary.light,
                      }}
                    />
                 </Box>
                 <Typography variant="h6" sx={{ fontSize: "1.1rem", fontWeight: 600 }}>
                    Connect With Me
                 </Typography>
              </Box>

              <Stack spacing={2}>
                {socialLinks.map((item, index) => (
                  <Box
                    key={index}
                    component="a"
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 2,
                      borderRadius: "16px",
                      background: "rgba(255, 255, 255, 0.02)", // Slightly lighter than card
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      textDecoration: "none",
                      color: "inherit",
                      transition: "all 0.2s ease",
                      "&:hover": {
                        background: "rgba(255, 255, 255, 0.05)",
                        borderColor: "rgba(255, 255, 255, 0.1)",
                        transform: "translateX(5px)",
                      }
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                       <Box 
                         sx={{ 
                           width: 40, 
                           height: 40, 
                           borderRadius: "10px", 
                           background: `${item.color}20`,
                           color: item.color,
                           display: "flex",
                           alignItems: "center",
                           justifyContent: "center"
                         }}
                       >
                         {item.icon}
                       </Box>
                       <Box>
                         <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                           {item.name}
                         </Typography>
                         <Typography variant="caption" color="text.secondary">
                           {item.platform}
                         </Typography>
                       </Box>
                    </Box>
                    <ArrowForwardIosIcon sx={{ fontSize: 14, color: "text.secondary", opacity: 0.5 }} />
                  </Box>
                ))}
              </Stack>
            </Box>

          </Paper>
        </MotionDiv>
      </Container>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={5000}
        onClose={(_, reason) => reason !== "clickaway" && setToast(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        {toast ? (
          <Alert onClose={() => setToast(null)} severity={toast.severity} variant="filled" sx={{ width: "100%" }}>
            {toast.text}
          </Alert>
        ) : undefined}
      </Snackbar>
    </Box>
  );
};

export default Contact;
