import React, { useState, useEffect } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Container,
  Stack,
  useTheme,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { NAV_LINKS, PERSONAL_INFO } from "../constants";

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navStyles = {
    background: scrolled ? "rgba(3, 0, 20, 0.5)" : "transparent",
    backdropFilter: scrolled ? "blur(10px)" : "none",
    borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.05)" : "none",
    transition: "all 0.3s ease",
    boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.1)" : "none",
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", height: "100%", background: "#030014" }}>
      <Typography variant="h6" sx={{ my: 2, fontWeight: "bold" }}>
        {PERSONAL_INFO.name.split(" ")[0]}
      </Typography>
      <List>
        {NAV_LINKS.map((item) => (
          <ListItem key={item.title} disablePadding>
            <Box
              component="a"
              href={item.href}
              sx={{
                width: "100%",
                padding: 2,
                color: "text.primary",
                textDecoration: "none",
                display: "block",
                textAlign: "center",
                "&:hover": { color: "primary.main" },
              }}
            >
              <ListItemText primary={item.title} />
            </Box>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <AppBar position="fixed" elevation={0} sx={navStyles}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Typography
            variant="h5"
            component="a"
            href="#"
            sx={{
              mr: 2,
              flexGrow: 1,
              fontWeight: 700,
              color: "inherit",
              textDecoration: "none",
              background: `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {PERSONAL_INFO.name.split(" ")[0]}
          </Typography>

          {!isMobile ? (
            <Stack direction="row" spacing={4}>
              {NAV_LINKS.map((item) => (
                <Box
                  key={item.title}
                  component="a"
                  href={item.href}
                  sx={{
                    color: "text.secondary",
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "color 0.2s",
                    "&:hover": { color: "primary.main" },
                  }}
                >
                  {item.title}
                </Box>
              ))}
            </Stack>
          ) : (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </Container>
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true, // Better open performance on mobile.
        }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: 240 },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
