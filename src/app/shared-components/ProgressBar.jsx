import React from "react";
import { Box, LinearProgress, Stack, styled } from "@mui/material";
const StyledLinearProgress = styled(LinearProgress)(() => ({
  ".MuiLinearProgress-bar": {
    backgroundColor: "#50CD89   ",
  },
}));
const ProgressBar = () => {
  return (
    <Box className="bg-[#F5F5FA] h-full w-full flex justify-center align-middle items-center">
      <Stack sx={{ width: "30%", color: "grey.500" }} spacing={2}>
        <StyledLinearProgress
          color="success"
          sx={{ backgroundColor: "#D9D9D9", height: "5px" }}
        />
      </Stack>
    </Box>
  );
};

export default ProgressBar;
