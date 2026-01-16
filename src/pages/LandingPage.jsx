import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Box,
  Container,
  Typography,
  Button,
  AppBar,
  Toolbar,
  useScrollTrigger,
  Fade,
  Avatar,
  AvatarGroup,
  Stack,
} from "@mui/material";
import { KeyboardArrowDown } from "@mui/icons-material";

function LandingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
    setMounted(true);
  }, [user, navigate]);

  if (!mounted) {
    return null;
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#000000" }}>
      {/* Navigation Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: trigger ? "rgba(0, 0, 0, 0.95)" : "transparent",
          backdropFilter: trigger ? "blur(10px)" : "none",
          transition: "all 0.3s ease",
          borderBottom: trigger ? "1px solid rgba(220, 38, 38, 0.2)" : "none",
        }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
          <Typography
            variant="h5"
            component="div"
            sx={{ flexGrow: 1, color: "white", fontWeight: 700 }}
          >
            🎬 {import.meta.env.VITE_APP_NAME || "MovieVerse"}
          </Typography>
          <Button
            color="inherit"
            component={Link}
            to="/login"
            sx={{ mr: 2, color: "white", fontWeight: 500, textTransform: "none" }}
          >
            Login
          </Button>
          <Button
            variant="contained"
            component={Link}
            to="/signup"
            sx={{
              bgcolor: "#dc2626",
              color: "white",
              textTransform: "none",
              fontWeight: 600,
              "&:hover": { bgcolor: "#b91c1c" },
            }}
          >
            Get Started
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section with Video Background */}
      <Box
        sx={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
        }}
      >
        {/* Video Background */}
        <Box
          component="video"
          autoPlay
          loop
          muted
          playsInline
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
          }}
        >
          <source src="/raindbow.mp4" type="video/mp4" />
        </Box>

        {/* Dark Overlay with Red Gradient */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.8) 100%), radial-gradient(circle at 30% 20%, rgba(220, 38, 38, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(185, 28, 28, 0.1) 0%, transparent 50%)",
            zIndex: 1,
          }}
        />

        {/* Content */}
        <Container
          maxWidth="lg"
          sx={{
            position: "relative",
            zIndex: 2,
            py: { xs: 8, md: 12 },
            pt: { xs: 12, md: 16 },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              gap: { xs: 4, md: 6 },
              alignItems: "flex-start",
            }}
          >
            {/* Left Side - Main Heading */}
            <Box>
              <Fade in={mounted} timeout={800}>
                <Typography
                  variant="h1"
                  component="h1"
                  sx={{
                    fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.5rem", lg: "5.5rem", xl: "6rem" },
                    fontWeight: 700,
                    lineHeight: 1.1,
                    color: "#ffffff",
                    mb: 0,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Unlock your new movie experience with MovieVerse.
                </Typography>
              </Fade>
            </Box>

            {/* Right Side - Description, CTA & Reviews */}
            <Box>
              <Fade in={mounted} timeout={1000}>
                <Box>
                  {/* Description Text */}
                  <Typography
                    sx={{
                      fontSize: { xs: "1rem", md: "1.125rem" },
                      fontWeight: 400,
                      lineHeight: 1.6,
                      color: "rgba(255, 255, 255, 0.9)",
                      mb: 4,
                      maxWidth: "540px",
                    }}
                  >
                    Built-in controls and automation for all your movie needs, helping you discover amazing films while managing your collection wisely.
                  </Typography>

                  {/* CTA Button & Reviews - Horizontal Layout */}
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    flexWrap="wrap"
                    sx={{ mb: 0 }}
                  >
                    <Button
                      variant="contained"
                      size="large"
                      component={Link}
                      to="/signup"
                      sx={{
                        bgcolor: "#dc2626",
                        color: "white",
                        px: 4,
                        py: 1.5,
                        minWidth: "140px",
                        textTransform: "none",
                        fontWeight: 600,
                        "&:hover": {
                          bgcolor: "#b91c1c",
                          transform: "translateY(-1px)",
                          boxShadow: "0 8px 20px rgba(220, 38, 38, 0.3)",
                        },
                        transition: "all 0.2s ease",
                      }}
                    >
                      Get Started
                    </Button>

                    {/* Reviews Section - Next to Button */}
                    <Stack
                      direction="row"
                      spacing={1.5}
                      alignItems="center"
                      sx={{ ml: { xs: 0, sm: 2 }, mt: { xs: 2, sm: 0 } }}
                    >
                      <AvatarGroup
                        max={3}
                        sx={{
                          "& .MuiAvatar-root": {
                            width: 32,
                            height: 32,
                            border: "2px solid white",
                            fontSize: "0.875rem",
                          },
                        }}
                      >
                        <Avatar sx={{ bgcolor: "#dc2626" }}>A</Avatar>
                        <Avatar sx={{ bgcolor: "#b91c1c" }}>B</Avatar>
                        <Avatar sx={{ bgcolor: "#991b1b" }}>C</Avatar>
                      </AvatarGroup>
                      <Typography
                        sx={{
                          color: "white",
                          fontSize: "0.875rem",
                          fontWeight: 500,
                          whiteSpace: "nowrap",
                        }}
                      >
                        4.5/5 <span style={{ opacity: 0.7, fontWeight: 400 }}>2,000+ reviews</span>
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </Fade>
            </Box>
          </Box>
        </Container>

        {/* Scroll Indicator */}
        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            color: "white",
            cursor: "pointer",
            zIndex: 3,
          }}
          onClick={() => {
            window.scrollTo({
              top: window.innerHeight,
              behavior: "smooth",
            });
          }}
        >
          <Typography
            sx={{
              fontSize: "0.75rem",
              fontWeight: 500,
              mb: 0.5,
              opacity: 0.8,
              textTransform: "uppercase",
              letterSpacing: "0.15em",
            }}
          >
            Scroll
          </Typography>
          <KeyboardArrowDown sx={{ fontSize: "1.5rem" }} />
        </Box>
      </Box>
    </Box>
  );
}

export default LandingPage;

