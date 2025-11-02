import { Select } from "@mui/material";
import "./style.scss";

const classes = {
  root: {
    "& .MuiSelect-select": {
      padding: "5px",
      fontFamily: "Manrope",
      fontSize: "14px",
      fontWeight: "500",
      borderRadius: "10px",
    },
    select: {
      fontFamily: "Manrope",
      fontSize: "14px",
      fontWeight: "500",
    },
    "& .css-6hp17o-MuiList-root-MuiMenu-list": {
      height: "350px !important",
    },
  },
};

const SelectField = ({
  options = [],
  label,
  inputProps,
  sx,
  name,
  className,
  handleChangeSelect,
  value,
  disabled = false,
  style,
  children,
  ...props
}) => {
  return (
    <Select
      name={name}
      disabled={disabled}
      className={`${classes.root} ${className}`}
      sx={sx}
      style={style}
      onChange={handleChangeSelect}
      value={value ? value : ""}
      inputProps={{ "aria-label": "Without label" }}
      {...props}
    >
      {children}
    </Select>
  );
};

export default SelectField;
