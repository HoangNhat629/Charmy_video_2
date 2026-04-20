import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

const PageNotFound = () => {
  return (
    <Box className="page_404">
      <Box className="content">
        <Box className="image_section" />
        <Typography variant="h1" className="error_code">404</Typography>
        <Typography variant="h4" className="title">Oops! Page Not Found</Typography>
        <Typography variant="body1" className="message">
          The page you're looking for doesn't exist or has been moved.
        </Typography>
        <Link to="/" style={{ textDecoration: "none" }}>
          <Button variant="contained" className="home_button">
            Back to Home
          </Button>
        </Link>
      </Box>
    </Box>
  );
};

export default PageNotFound;
