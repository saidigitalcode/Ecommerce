import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  // Hide navbar when on Login or Register pages
  const hideNavbarRoutes = ["/", "/register"];
  if (hideNavbarRoutes.includes(location.pathname)) return null;

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Button color="inherit" component={Link} to="/home" sx={{ flexGrow: 1, justifyContent: 'flex-start' }}>
          MyShop
        </Button>
        <Button color="inherit" component={Link} to="/add-product">
          Add Product
        </Button>
                <Button color="inherit" component={Link} to="/">
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
