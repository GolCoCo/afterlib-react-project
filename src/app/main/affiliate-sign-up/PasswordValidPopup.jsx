import React from "react";
import "./PasswordValidPopup.css";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CheckIcon from "@mui/icons-material/CheckCircleRounded";

function PasswordValidPopup({ password }) {
  function hasUpperCase(str) {
    return /[A-Z]/.test(str);
  }

  function hasLowerCase(str) {
    return /[a-z]/.test(str);
  }

  function hasNumber(str) {
    return /[0-9]/.test(str);
  }

  function hasSpecialCharacter(str) {
    return /[!@#$%^&*()_+{}\[\]:;<>,.?~\\-]/.test(str);
  }

  const iconSize = "small";

  const LengthValid = password.length >= 4;
  const UpperValid = hasUpperCase(password);
  const LowerValid = hasLowerCase(password);
  const NumberValid = hasNumber(password);
  const SpecialValid = hasSpecialCharacter(password);

  return (
    <Box
      className="password-valid-popup"
      sx={{
        "& .MuiTypography-root": {
          fontSize: 12,
          lineHeight: 2.2,
        },
      }}
    >
      <Box className="popup-content">
        <Box className="popup-title">
          <Typography>Your password must contain</Typography>
        </Box>
        <Box
          className={`popup-msg ${
            LengthValid ? "password-valid" : "password-error"
          }`}
        >
          <CheckIcon fontSize={iconSize} />
          <Typography className={LengthValid ? "" : "font-medium"}>a minimum of 4 characters</Typography>
        </Box>
        {/* <Box
          className={`popup-msg ${
            UpperValid ? "password-valid" : "password-error"
          }`}
        >
          <CheckIcon fontSize={iconSize} />
          <Typography className={LengthValid ? "" : "font-medium"}>an uppercase character</Typography>
        </Box> */}
        {/* <Box
          className={`popup-msg ${
            LowerValid ? "password-valid" : "password-error"
          }`}
        >
          <CheckIcon fontSize={iconSize} />
          <Typography className={LengthValid ? "" : "font-medium"}>a lowercase character</Typography>
        </Box> */}
        {/* <Box
          className={`popup-msg ${
            NumberValid ? "password-valid" : "password-error"
          }`}
        >
          <CheckIcon fontSize={iconSize} />
          <Typography className={LengthValid ? "" : "font-medium"}>a number</Typography>
        </Box>
        <Box
          className={`popup-msg ${
            SpecialValid ? "password-valid" : "password-error"
          }`}
        >
          <CheckIcon fontSize={iconSize} />
          <Typography className={LengthValid ? "" : "font-medium"}>a special character</Typography>
        </Box> */}
      </Box>
      <div className="arrow"></div>
    </Box>
  );
}

export default PasswordValidPopup;
