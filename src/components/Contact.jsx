import React from "react";
import { 
  Box, 
  Container, 
  Typography, 
  Button, 
  TextField, 
  Stack, 
  InputAdornment, 
  Paper,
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

const MotionDiv = motion.div;

const Contact = () => {
  const theme = useTheme();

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
      platform: "@sourabh", // Placeholder handle, ideally from constants if available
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
                    color: "black",
                    mb: 1,
                  }}
                >
                  Get in Touch
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontSize: "0.95rem" }}>
                  Have something to discuss? Send me a message and let's talk.
                </Typography>
              </Box>
              <ShareIcon sx={{ color: "text.secondary", fontSize: 24, cursor: "pointer", "&:hover": { color: "primary.main" } }} />
            </Box>

            <Box component="form" noValidate autoComplete="off" sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2.5 }}>
              <TextField 
                fullWidth 
                placeholder="Your Name" 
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
                placeholder="Your Email" 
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
                placeholder="Your Message" 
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
                variant="contained" 
                size="large"
                endIcon={<SendIcon />}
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
                }}
              >
                Send Message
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
    </Box>
  );
};

export default Contact;
