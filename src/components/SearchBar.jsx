import * as React from "react";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";

const PLACEHOLDER = "rgba(0,0,0,0.5)"; // lighter grey for white background

export default function SearchBar({
  placeholder = "Search…",
  value,
  onChange,
  onSubmit,
}) {
  return (
    <Box
      component="form"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSubmit) onSubmit();
      }}
      sx={{
        position: "relative",
        width: "100%",
        borderRadius: 2,
        bgcolor: "#f7f7f7", // light gray background
        border: "1px solid rgba(0,0,0,0.15)",
        transition: "background-color .2s ease, border-color .2s ease",
        "&:hover": {
          bgcolor: "#f0f0f0",
          borderColor: "rgba(0,0,0,0.25)",
        },
      }}
    >
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          pl: 1.5,
          pointerEvents: "none",
          color: "rgba(0,0,0,0.5)",
        }}
      >
        <SearchIcon />
      </Box>

      <InputBase
        placeholder={placeholder}
        inputProps={{ "aria-label": "search" }}
        value={value}
        onChange={onChange}
        sx={{
          color: "#000", // black text
          width: "100%",
          pl: (theme) => `calc(1em + ${theme.spacing(4)})`,
          pr: 1.5,
          py: 1.25,
          lineHeight: 1.4,
          "& .MuiInputBase-input::placeholder": {
            color: PLACEHOLDER,
            opacity: 1,
          },
        }}
      />
    </Box>
  );
}
