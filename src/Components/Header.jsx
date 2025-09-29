import React, { useState } from "react";
import { AppBar, Box, Button, Stack, Toolbar, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { APP_LOGO, navMenuList } from "../utils/constants";
import NavLinkItem from "./NavLinkItem";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <AppBar
      position="relative"
      sx={{
        width:'100%',
        backgroundColor: "#fff",
        py: 1,
        px: { xs: 2, sm: 6, md: 8, lg: 20 },
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* LOGO */}
        <Box component="img" src={APP_LOGO} sx={{ height: "40px" }} />

        {/* Desktop Nav Links */}
        <Box component="nav">
          <Stack
            component="ul"
            direction="row"
            spacing={3}
            sx={{
              listStyle: "none",
              m: 0,
              p: 0,
              display: { xs: "none", md: "flex" },
              alignItems: "center",
            }}
          >
            {navMenuList.map((eachLink) => (
              <NavLinkItem navLink={eachLink} key={eachLink.id} />
            ))}
          </Stack>
        </Box>

        {/* Desktop Buttons */}
        <Stack
          direction="row"
          spacing={4}
          sx={{ display: { xs: "none", md: "flex" } }}
        >
          <Button
            sx={{
              textTransform: "none",
              color: "#ea590c",
              fontSize: "16px",
              whiteSpace: "nowrap",
            }}
          >
            Sign In
          </Button>
          <Button
            variant="contained"
            sx={{
              textTransform: "none",
              bgcolor: "#ea590c",
              fontSize: "16px",
              whiteSpace: "nowrap",
            }}
          >
            Post Job
          </Button>
        </Stack>

        {/* Mobile Menu Icon */}
        <IconButton
          sx={{ display: { md: "none" } }}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      {/* Mobile Nav Menu */}
      {menuOpen && (
        <Box
          component="nav"
          sx={{
            px: { xs: 2, sm: 6, md: 8, lg: 20 },
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            backgroundColor: "#fff",
            padding: "16px",
            zIndex: 50,
            display: { xs: "block", md: "none" },
          }}
        >
          <Stack
            spacing={2}
            component="ul"
            sx={{
              listStyle: "none",
              m: 0,
            }}
          >
            {navMenuList.map((eachLink) => (
              <NavLinkItem navLink={eachLink} key={eachLink.id} />
            ))}
          </Stack>
          <Stack spacing={2} marginTop={2}>
            <Box
              sx={{
                color: "#ea590c",
                fontSize: "16px",
                whiteSpace: "nowrap",
              }}
            >
              Sign In
            </Box>
            <Button
              variant="contained"
              sx={{
                textTransform: "none",
                bgcolor: "#ea590c",
                fontSize: "16px",
                whiteSpace: "nowrap",
              }}
            >
              Post Job
            </Button>
          </Stack>
        </Box>
      )}
    </AppBar>
  );
};

export default Header;
