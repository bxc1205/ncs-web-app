import { Button } from "@mui/material"
// import "./style.scss";

const classes = {
  buttonClass: {
    borderRadius: "10px",
    // width: "100px",
    fontSize: "24px",
    fontFamily: "Manrope",
    fontWeight: "semi-bold",
    color: "white", // Specify the desired text color for the Save button
    background: "#0A87CA", // Specify the desired background color for the Save button
    border: "1px solid #DAE7F3", // Specify the desired background color for the Cancel button
    "&:hover": {
      border: "1px solidrgb(243, 236, 218)", // Specify the desired border properties for hover
    },
  },
};

const GeneralButton = ({className, type, children, onClickButton, ...props}) => {
    return (
        <Button type={type} sx={classes.buttonClass} onClick={onClickButton} className={`buttonClass ${className}`} {...props} >
            {children}
        </Button>
    );
}

export default GeneralButton;