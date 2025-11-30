import React, { useState } from "react";
import { Box, CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import CustomAppBar from "../components/CustomAppBar";
import CustomBottomNavigation from "../components/CustomBottomNavigation";
import Dashboard from "../components/Dashboard";
import Track from "../components/Track";
import History from "../components/History";

const theme = createTheme();

const MainPage = () => {
  const [currentTab, setCurrentTab] = useState("dashboard");

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const renderMainContent = () => {
    switch (currentTab) {
      case "track":
        return <Track />;
      case "history":
        return <History />;
      case "dashboard":
      default:
        return <Dashboard />;
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          {/* App Bar */}
          <CustomAppBar />

          {/* Main Content Area */}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              paddingTop: "64px",
              paddingBottom: "56px",
              overflow: "auto",
            }}
          >
            {renderMainContent()}
          </Box>

          {/* Bottom Navigation */}
          <CustomBottomNavigation
            value={currentTab}
            onChange={handleTabChange}
          />
        </Box>
      </ThemeProvider>
    </LocalizationProvider>
  );
};

export default MainPage;
