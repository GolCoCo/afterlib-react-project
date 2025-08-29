import React from "react";
import { StoreDeleteIcon } from "app/shared-components/svgs";
import { Box, useTheme } from "@mui/material";
import StyledIcon from "app/shared-components/StyledIcon";

export default function DeleteFilter({ ...rest }) {
  return (
    <Box
      className="flex cursor-pointer px-8 w-full h-[3.2rem] hover:bg-[#F5F5FA]"
      {...rest}
    >
      <Box className="flex items-center justify-between w-full">
        <Box className="flex items-center space-x-10">
          <span className="flex items-center justify-center w-20 h-20">
            <StyledIcon>
              <StoreDeleteIcon />
            </StyledIcon>
          </span>
          <span className="text-[#D12626] font-medium text-14">Delete</span>
        </Box>
      </Box>
    </Box>
  );
}
