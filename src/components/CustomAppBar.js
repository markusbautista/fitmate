import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

const CustomAppBar = () => {
  return (
    <AppBar
      position="fixed"
      elevation={4}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          FitMate
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default CustomAppBar;
