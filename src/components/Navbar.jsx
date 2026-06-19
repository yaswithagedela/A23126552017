import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from "@mui/material";

import {
  Home,
  Work,
  Favorite,
  Dashboard
} from "@mui/icons-material";

import { Link } from "react-router-dom";

function Navbar() {

  return (

    <AppBar
      position="sticky"
      sx={{
        background:
          "linear-gradient(90deg,#2563eb,#7c3aed)",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.2)"
      }}
    >

      <Toolbar>

        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
            letterSpacing: "1px"
          }}
        >
          JOBHUB AI
        </Typography>

        <Box>

          <Button
            color="inherit"
            component={Link}
            to="/"
            startIcon={<Home />}
          >
            Home
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/add-job"
            startIcon={<Work />}
          >
            Add Job
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/saved"
            startIcon={<Favorite />}
          >
            Saved
          </Button>

          <Button
            color="inherit"
            component={Link}
            to="/dashboard"
            startIcon={<Dashboard />}
          >
            Dashboard
          </Button>

        </Box>

      </Toolbar>

    </AppBar>
  );
}

export default Navbar;