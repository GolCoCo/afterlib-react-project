import React from "react";
import { CollectionsOptionInfoCreatedByIcon } from "app/shared-components/svgs";
import { Box, useTheme } from "@mui/material";
import StyledIcon from "app/shared-components/StyledIcon";

export default function CreatedByFilter({ createUser }) {
  const theme = useTheme();
  return (
    <Box className="group">
      <Box className="flex items-center justify-between w-full">
        <Box className="flex items-center space-x-10">
          <span className="flex items-center justify-center w-20 h-20">
            <StyledIcon>
              <CollectionsOptionInfoCreatedByIcon />
            </StyledIcon>
          </span>
          <span className="text-12 font-medium">
            Created by {createUser}
          </span>
        </Box>
      </Box>
    </Box>
  );
}
