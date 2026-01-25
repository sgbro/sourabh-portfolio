import React, { useState, useEffect, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Menu as MenuIcon, Code2 } from "lucide-react";
import { motion } from "framer-motion";
import EyeTracking from "./EyeTracking";

import { NAV_LINKS } from "../constants";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const theme = useTheme();
  // eslint-disable-next-line no-unused-vars
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  
  // Use a ref to store observer so we can disconnect it on unmount
  const observerRef = useRef(null);

  useEffect(() => {
    // Optimized Active Section Tracker using IntersectionObserver
    const options = {
      root: null, // viewport
      rootMargin: '-45% 0px -45% 0px', // Active when element is in the middle of screen
      threshold: 0
    };

    const handleIntersect = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
        }
      });
    };

    observerRef.current = new IntersectionObserver(handleIntersect, options);

    NAV_LINKS.forEach((item) => {
      // Extract ID from href (remove #)
      const element = document.getElementById(item.href.substring(1));
      if (element) {
        observerRef.current.observe(element);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        textAlign: "center",
        height: "100%",
        bgcolor: "background.paper",
        pt: 4,
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
        <Code2 size={48} color={theme.palette.text.primary} />
      </Box>
      <List>
        {NAV_LINKS.map((item) => (
          <ListItem key={item.title} disablePadding>
            <Button
              href={item.href}
              sx={{
                width: "100%",
                py: 2,
                color: activeSection === item.href.substring(1) ? "primary.main" : "text.primary",
                fontWeight: 600,
                bgcolor: activeSection === item.href.substring(1) ? "rgba(0,0,0,0.05)" : "transparent"
              }}
            >
              {item.title}
            </Button>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        component={motion.nav}
        position="fixed"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        sx={{
          top: { xs: 20, md: 32 },
          left: 0,
          right: 0,
          width: "fit-content",
          maxWidth: { xs: "95%", md: "850px" },
          mx: "auto",
          borderRadius: "9999px",
          background: "rgba(255, 255, 255, 0.65)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.6)",
          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 15px -3px rgba(0, 0, 0, 0.05)",
          backgroundImage: "none",
          zIndex: 1100,
          padding: "5px", 
        }}
        elevation={0}
      >
        <Toolbar 
            disableGutters
            sx={{ 
                minHeight: "unset", 
                height: { xs: "56px", md: "54px" },
                px: 2,
                gap: 1
            }}
        >
          {/* Left: Eye Tracker */}
          <Box sx={{ display: "flex", alignItems: "center", pr: 2 }}>
            <EyeTracking />
          </Box>

          {/* Desktop Menu */}
          <Box 
            component="nav"
            sx={{ 
                display: { xs: "none", md: "flex" }, 
                gap: 0, 
                position: 'relative'
            }}
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <Box key={item.title} sx={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}>
                    {isActive && (
                        <Box
                            component={motion.div}
                            layoutId="activePill"
                            transition={{ 
                                type: "spring", 
                                stiffness: 400, 
                                damping: 30,
                            }}
                            style={{
                                position: "absolute",
                                inset: 0,
                                backgroundColor: "#000000",
                                borderRadius: "9999px",
                                zIndex: 0
                            }}
                        />
                    )}
                    <Button
                        href={item.href}
                        disableRipple
                        sx={{
                            position: "relative",
                            zIndex: 1,
                            color: isActive ? "#ffffff" : "text.secondary",
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            px: 3,
                            py: 1,
                            minWidth: "unset",
                            borderRadius: "9999px",
                            transition: "color 0.2s",
                            "&:hover": {
                                color: isActive ? "#ffffff" : "#000000",
                                bgcolor: "transparent"
                            }
                        }}
                    >
                        {item.title}
                    </Button>
                </Box>
              );
            })}
          </Box>

           {/* Mobile Menu Icon */}
           <Box sx={{ display: { xs: "flex", md: "none" }, flexGrow: 1, justifyContent: "flex-end" }}>
            <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{ color: "text.primary" }}
            >
                <MenuIcon />
            </IconButton>
           </Box>
        </Toolbar>
      </AppBar>
      
      {/* Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 280, borderRadius: "20px 0 0 20px" },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;
