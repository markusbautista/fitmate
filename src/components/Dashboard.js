import React from "react";
import { Box, Typography } from "@mui/material";

const Dashboard = () => {
  return (
    <Box
      sx={{
        display: "flex",
        py: { xs: 1, md: 4 },
        px: { xs: 2, md: 20 },
        width: "100%",
      }}
    >
      <Typography variant="h4" component="h1" color="primary">
        Dashboard Page
      </Typography>
    </Box>
  );
};

export default Dashboard;
