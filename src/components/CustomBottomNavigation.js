import React from "react";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Timeline,
  History as HistoryIcon,
} from "@mui/icons-material";

const CustomBottomNavigation = ({ value, onChange }) => {
  return (
    <Paper
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
      elevation={3}
    >
      <BottomNavigation value={value} onChange={onChange} sx={{ height: 56 }}>
        <BottomNavigationAction
          label="Dashboard"
          value="dashboard"
          icon={<DashboardIcon />}
        />
        <BottomNavigationAction
          label="Track"
          value="track"
          icon={<Timeline />}
        />
        <BottomNavigationAction
          label="History"
          value="history"
          icon={<HistoryIcon />}
        />
      </BottomNavigation>
    </Paper>
  );
};

export default CustomBottomNavigation;
