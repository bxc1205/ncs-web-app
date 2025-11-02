import { useState, useCallback } from "react";
import { TextField } from "@mui/material";

const InputField = ({
  sx,
  classes = "",
  value = "",
  placeholder = "",
  color,
  type = "text",
  name,
  id,
  size,
  margin,
  variant,
  onChange,
  slotProps,
  error,
  helperText,
}) => {
  return (
    <TextField
      onChange={onChange}
      classes={classes}
      value={value}
      sx={sx}
      placeholder={placeholder}
      color={color}
      variant={variant}
      type={type}
      name={name}
      id={id}
      size={size}
      margin={margin}
      slotProps={slotProps}
      error={error}
      helperText={helperText}
    />
  );
};

export default InputField;
