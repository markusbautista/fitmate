import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper } from "@mui/material";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";

const Track = () => {
  const [breakfastTime, setBreakfastTime] = useState(null);
  const [dinnerTime, setDinnerTime] = useState(null);

  // Calculate dinner time when breakfast time changes (8-hour eating window)
  const calculateDinnerFromBreakfast = (breakfastTime) => {
    if (!breakfastTime) return null;
    const dinner = new Date(breakfastTime);
    dinner.setHours(dinner.getHours() + 8);
    return dinner;
  };

  // Calculate breakfast time when dinner time changes (16-hour fasting window)
  const calculateBreakfastFromDinner = (dinnerTime) => {
    if (!dinnerTime) return null;
    const breakfast = new Date(dinnerTime);
    breakfast.setHours(breakfast.getHours() + 16);
    // If it goes to next day, subtract 24 hours to get same day calculation
    if (breakfast.getDate() !== dinnerTime.getDate()) {
      breakfast.setHours(breakfast.getHours() - 24);
    }
    return breakfast;
  };

  // Handle breakfast time change
  const handleBreakfastChange = (newTime) => {
    setBreakfastTime(newTime);
    if (newTime) {
      setDinnerTime(calculateDinnerFromBreakfast(newTime));
    }
  };

  // Handle dinner time change
  const handleDinnerChange = (newTime) => {
    setDinnerTime(newTime);
    if (newTime) {
      setBreakfastTime(calculateBreakfastFromDinner(newTime));
    }
  };

  const handleSaveIF = () => {
    console.log("Intermittent Fasting Schedule:");
    console.log("First Meal (Breakfast):", breakfastTime?.toLocaleTimeString());
    console.log("Last Meal (Dinner):", dinnerTime?.toLocaleTimeString());
    console.log("Eating Window: 8 hours");
    console.log("Fasting Window: 16 hours");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        py: { xs: 1, md: 4 },
        px: { xs: 2, md: 40 },
        width: "100%",
      }}
    >
      <Typography variant="h4" component="h1" color="primary">
        Track
      </Typography>

      <Paper
        elevation={2}
        sx={{
          padding: 3,
          borderRadius: 2,
        }}
      >
        <Typography variant="h6" gutterBottom color="text.secondary">
          Set Your Eating Window
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            alignItems: "stretch",
          }}
        >
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" gutterBottom>
              First Meal (Breakfast)
            </Typography>
            <TimePicker
              label="Breakfast Time"
              value={breakfastTime}
              onChange={handleBreakfastChange}
              enableAccessibleFieldDOMStructure={false}
              slots={{
                textField: TextField,
              }}
              slotProps={{
                textField: {
                  size: "small",
                  fullWidth: true,
                },
              }}
            />
          </Box>

          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" gutterBottom>
              Last Meal (Dinner)
            </Typography>
            <TimePicker
              label="Dinner Time"
              value={dinnerTime}
              onChange={handleDinnerChange}
              enableAccessibleFieldDOMStructure={false}
              slots={{
                textField: TextField,
              }}
              slotProps={{
                textField: {
                  size: "small",
                  fullWidth: true,
                },
              }}
            />
          </Box>
        </Box>

        <Box sx={{ mt: 3, display: "flex" }}>
          <Button
            variant="contained"
            color="primary"
            disabled={!breakfastTime || !dinnerTime}
            onClick={handleSaveIF}
            sx={{ px: 4, flex: 1 }}
          >
            Save IF Schedule
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default Track;
