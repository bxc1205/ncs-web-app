import {
  Box,
  Checkbox,
  FormControl,
  Grid2,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Tooltip,
} from "@mui/material";
import { PROJECT_INFO_TYPE } from "../../../constant";
import { useState } from "react";
import {
  FRIGHT_TYPE,
  FRIGHT_STANDARD,
  CALL_BEFORE_LIST,
  THIRD_PARTY_CARRIERS,
} from "../../../constant/index";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
//   ...theme.typography.body2,
//   padding: theme.spacing(2),
//   color: theme.palette.text.secondary,
//   height: "75vh",
//   borderRadius: "10px",
//   overflowY: "auto",
//   maxWidth: "50vw",
//   whiteSpace: "no-wrap",
// }));

const classes = {
  input: {
    fontSize: "12px",
    "&::placeholder": {
      fontSize: "12px !importnat",
    },
  },

  inputFontSize: {
    "& .MuiOutlinedInput-root": {
      fontSize: "12px !important",
    },
  },

  labelFocused: {
    color: "lightgrey",
    fontSize: "12px !important",
    "&.MuiInputLabel-root.Mui-focused": {
      color: "#1976d2", // Change the color to your desired color on focus
      fontSize: "12px !important",
    },
    // "&.MuiOutlinedInput-notchedOutline": { fontSize: "12px !iportant" }
  },
  inputBox: {
    fontSize: "12px",
    // "&::placeholder": {
    //   fontSize: "12px !importnat"
    // },
    // "& .css-1n4twyu-MuiInputBase-input-MuiOutlinedInput-input":{
    "& .MuiInputBase-input": {
      backgroundColor: "#bed6e5", //"#EEF5FB",
      fontSize: "12px !important",
      textOverflow: "ellipsis",
    },
  },
};

const Project = () => {
  const frightFeilds = {
    freightTerms: "FFA - Full Freight Allowed",
    freightMethod: "Standard",
    freightCarrierDetails: "BC-1",
    packagingTag: "TT-1",
    notBeforeDate: "",
    doNotShipUps: false,
    freightCarrier: "RC01",
    thirdPartyAccountNo: "",
    thirdPartyAddress: "",
    thirdPartyAddress2: "",
    thirdPartyCity: "",
    thirdPartyState: "",
    thirdPartyZipCode: "",
    callBefore: "",
    callBeforeContact: "",
    callBeforePhone: "",
    userEmail: "abc@gmail.com",
    isUserEmailChecked: true,
    altEmail1: "abc@gmail.com",
    isAlt1EmailChecked: true,
    altEmail2: "",
    isAlt2EmailChecked: false,
    custEmail: "",
    isCustEmailChecked: false,
    shiptoEmail: "abc@gmail.com",
    isShipToEmailChecked: true,
    isLateNotificationEmailChecked: false,
    lateNotificationEmail: "",
  };

  const projectFields = {
    projectName: "PT-124",
    projectLocation: "",
    customerQuoteNo: "112",
  };
  const customerCode = PROJECT_INFO_TYPE.PROJECT;

  const [projectFeildsError, setProjectFieldsError] = useState({
    projectLocation: "",
    projectName: "",
    customerQuoteNo: "",
  });
  const [openPopUp, setOpenPopUp] = useState(false);
  const [isUserEmail, setIsUserEmail] = useState(false);
  const [emailUponShipmentError, setEmailShipmentUponError] = useState({
    userEmail: "",
    altEmail1: "",
    altEmail2: "",
    custEmail: "",
    shiptoEmail: "",
    lateNotificationEmail: "",
  });
  const [isAltEmail, setIsAltEmail] = useState(false);
  const [isAltEmail2, setIsAltEmail2] = useState(false);
  const [customerFields, setCustomersFields] = useState({
    selltoCustomerNo: "",
    selltoCustomerName: "",
    selltoAddress: "",
    selltoAddress2: "",
    selltoCity: "",
    selltoState: "",
    selltoZipCode: "",
    selltoCountryCode: "",
    selltoContact: "",
    selltoContactPhoneNo: "",
    selltoContactEmail: "",
  });

  const [customerFieldError, setCustomerFieldError] = useState({
    selltoCustomerNo: "",
    selltoCustomerName: "",
    selltoAddress: "",
    selltoAddress2: "",
    selltoCity: "",
    selltoState: "",
    selltoZipCode: "",
    selltoCountryCode: "",
    selltoContact: "",
    selltoContactPhoneNo: "",
    selltoContactEmail: "",
  });

  const [shiptoFields, setShipTofields] = useState({
    fieldBool02: false,
    shiptoCode: "",
    shiptoName: "",
    shiptoAddress: "",
    shiptoAddress2: "",
    shiptoCity: "",
    shiptoState: "",
    shipToZipCode: "",
    shiptoCountryCode: "",
    shiptoContact: "",
    shiptoContactPhoneNo: "",
    shiptoContactEmail: "",
  });

  const [shiptoFieldsError, setShipTofieldsError] = useState({
    shiptoName: "",
    shiptoAddress: "",
    shiptoCity: "",
    shiptoState: "",
    shipToZipCode: "",
    shiptoCountryCode: "",
    shiptoContact: "",
    shiptoContactPhoneNo: "",
    shiptoContactEmail: "",
  });

  const [upsShiptToFields, setUpsShipFieldsTo] = useState({
    shipAlternateUps: false,
    alternateUpscode: "",
    alternateUpsname: "",
    alternateUpsaddress: "",
    alternateUpsaddress2: "",
    alternateUpscity: "",
    alternateUpsstate: "",
    alternateUpscountry: "",
    alternateUpszipCode: "",
  });

  const [upsShiptToFieldsError, setUpsShipFieldsToError] = useState({
    // alternateUpscode: "",
    alternateUpsname: "",
    alternateUpsaddress: "",
    alternateUpsaddress2: "",
    alternateUpscity: "",
    alternateUpsstate: "",
    alternateUpscountry: "",
    alternateUpszipCode: "",
  });
  const [isCustomerEmail, setIsCustomerEmail] = useState(false);
  const [isShipToEmail, setIsShipToEmail] = useState(false);
  const [islateNotificationEmail, setIsLateNotificationEmail] = useState(false);

  const handleChange = () => {};

  const handleSelectDate = (e) => {};

  const formatPhoneNumber = (value) => {
    const formattedValue = value?.replace(
      /(\d{3})(\d{3})(\d{4})/,
      "($1) $2-$3"
    );
    return formattedValue;
  };

  return (
    <Box className="box__container__blue">
      <Box sx={{ flexGrow: 1, margin: "15px" }}>
        <Grid2 container spacing={2}>
          <Grid2 size={{ xs: 6, lg: 6, md: 6 }} sx={{ borderRadius: "10px" }}>
            <Paper className="CustomScrollbar">
              <Box
                sx={{
                  borderBottom: "1px solid #c6d8e7",
                  paddingBottom: "20px",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    width: "100%",
                  }}
                >
                  <Grid2 container spacing={1} sx={{ paddingTop: "20px" }}>
                    <Grid2 size={{ xs: 12, md: 6, lg: 2 }}>
                      <div className={"text-option-grid"}>Project</div>
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6, lg: 10 }}>
                      <Grid2 container spacing={1}>
                        <Grid2 size={{ xs: 6, lg: 6, md: 6 }}>
                          <Tooltip title={projectFields.projectName} arrow>
                            <TextField
                              // InputLabelProps={{
                              //   classes: {
                              //     root: classes.labelFocused,
                              //   },
                              // }}
                              // className={`${classes.inputFontSize} ${
                              //   projectFields.projectName
                              //     ? classes.inputBox
                              //     : ""
                              // }`}
                              sx={classes.inputFontSize}
                              style={{ width: "100%" }}
                              placeholder={"Name"}
                              name="projectName"
                              onChange={handleChange}
                              value={projectFields.projectName}
                              size="small"
                              label="Name"
                              // inputProps={{
                              //   maxLength: 50,
                              // }}
                            />
                          </Tooltip>
                        </Grid2>

                        <Grid2 size={{ xs: 6, lg: 6, md: 6 }}>
                          <Tooltip title={projectFields.projectLocation} arrow>
                            <TextField
                              // InputProps={{
                              //   classes: { input: classes.input },
                              // }}
                              // InputLabelProps={{
                              //   classes: {
                              //     root: classes.labelFocused,
                              //   },
                              // }}
                              // className = {classes.inputFontSize}
                              // className={`${classes.inputFontSize} ${
                              //   projectFields.projectLocation
                              //     ? classes.inputBox
                              //     : ""
                              // }`}
                              style={{ width: "100%" }}
                              placeholder={"Location"}
                              name="projectLocation"
                              onChange={handleChange}
                              value={projectFields.projectLocation}
                              // inputProps={{
                              //   maxLength: 50,
                              // }}
                              size="small"
                              label="Location"
                            />
                          </Tooltip>
                        </Grid2>

                        <Grid2 size={{ xs: 12, lg: 3, md: 6 }}>
                          <Tooltip title={projectFields.customerQuoteNo} arrow>
                            <TextField
                              // InputLabelProps={{
                              //   classes: {
                              //     root: classes.labelFocused,
                              //   },
                              // }}
                              // className={`${classes.inputFontSize} ${
                              //   projectFields.customerQuoteNo
                              //     ? classes.inputBox
                              //     : ""
                              // }`}
                              // className={projectFields.customerQuoteNo ? classes.inputBox : ""}
                              style={{ width: "100%" }}
                              placeholder="Quote No"
                              name="customerQuoteNo"
                              onChange={handleChange}
                              value={projectFields.customerQuoteNo}
                              error={projectFeildsError.customerQuoteNo}
                              // inputProps={{ maxLength: 20 }}
                              size="small"
                              label="Quote No"
                            />
                          </Tooltip>
                        </Grid2>
                      </Grid2>
                    </Grid2>
                  </Grid2>
                </Box>
              </Box>
            </Paper>
          </Grid2>
          <Grid2 size={{ xs: 6, lg: 6, md: 6 }} sx={{ borderRadius: "10px" }}>
            <Paper className="CustomScrollbar">
              <Box
              // sx={{ margin: "20px" }}
              >
                <Box
                  sx={{
                    // display: "flex",
                    // flexDirection: "column",
                    borderBottom: "1px solid #c6d8e7",
                    paddingBottom: "8px",
                    // marginTop: "20px",
                    gap: "20px",
                  }}
                >
                  {/* <Box sx={{ display: "flex" }}> */}
                  <Grid2
                    container
                    spacing={1}
                    sx={{ paddingTop: "20px" }}
                    // sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Grid2 size={{ xs: 12, lg: 2, md: 12 }}>
                      <div className={"text-option-grid"}>Freight</div>
                    </Grid2>

                    <Grid2 size={{ xs: 12, lg: 10, md: 12 }}>
                      <Grid2 container spacing={1}>
                        <Grid2 size={{ xs: 12, lg: 5, md: 12 }}>
                          <Tooltip title={frightFeilds.freightTerms} arrow>
                            <Box
                              sx={{
                                display: "flex",
                                gap: "20px",
                                flexDirection: "column",
                              }}
                            >
                              <FormControl fullWidth size="small">
                                <InputLabel
                                  id="demo-simple-select-label"
                                  // className={classes.labelFocused}
                                >
                                  Terms
                                </InputLabel>
                                <Select
                                  sx={{
                                    fontSize: "12px",
                                    backgroundColor:
                                      frightFeilds.freightTerms !==
                                      FRIGHT_TYPE[0]
                                        ? "#bed6e5"
                                        : "",
                                  }}
                                  name={"freightTerms"}
                                  onChange={(e) => handleChange(e, "F")}
                                  value={frightFeilds.freightTerms}
                                  label="Terms"
                                >
                                  {FRIGHT_TYPE.map((item, index) => (
                                    <MenuItem key={index} value={item}>
                                      {item}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Box>
                          </Tooltip>
                        </Grid2>

                        <Grid2 size={{ xs: 12, lg: 3, md: 12 }}>
                          <Tooltip title={frightFeilds.notBeforeDate} arrow>
                            <Box
                              sx={
                                {
                                  // display: "flex",
                                  // gap: "20px",
                                  // alignItems: "center",
                                }
                              }
                            >
                              <LocalizationProvider dateAdapter={AdapterDayjs}>
                                <DatePicker
                                  sx={{
                                    "& .MuiInputBase-root": {
                                      fontSize: "12px !important",
                                    },
                                    "& .MuiInputAdornment-root": {
                                      marginLeft: "-8px !important",
                                    },
                                    "& .MuiInputLabel-root": {
                                      color: "lightgrey",
                                      fontSize: "12px !important",
                                    },
                                    "& .MuiInputLabel-root.Mui-focused": {
                                      color: "#1976d2",
                                    },
                                    width: "100%",
                                    backgroundColor: frightFeilds.notBeforeDate
                                      ? "#bed6e5"
                                      : "",
                                  }}
                                  handleChange={handleSelectDate}
                                  value={frightFeilds.notBeforeDate || null}
                                  name="notBeforeDate"
                                  label={"Do Not Ship Before"}
                                  style={{ background: "red" }}
                                />
                              </LocalizationProvider>
                            </Box>
                          </Tooltip>
                        </Grid2>

                        <Grid2 size={{ xs: 12, lg: 4, md: 12 }}>
                          <Tooltip title={frightFeilds.packagingTag} arrow>
                            <Box
                              sx={
                                {
                                  // display: "flex",
                                  // gap: "20px",
                                  // marginTop: "1px",
                                  // flexDirection: "column",
                                }
                              }
                            >
                              <TextField
                                className={classes.inputFontSize}
                                // InputLabelProps={{
                                //   classes: {
                                //     root: classes.labelFocused,
                                //   },
                                // }}
                                sx={{
                                  ".MuiInputBase-input": {
                                    textOverflow: "ellipsis",
                                  },
                                  fontSize: "12px !important",
                                  backgroundColor: frightFeilds.packagingTag
                                    ? "#bed6e5"
                                    : "",
                                  width: "100%",
                                }}
                                value={frightFeilds.packagingTag}
                                name={"packagingTag"}
                                onChange={(e) => handleChange(e, "F")}
                                label="Packaging Tag"
                                size="small"
                                // inputProps={{
                                //   maxLength: 40,
                                //   textOverflow: "ellipsis",
                                // }}
                              />
                            </Box>
                          </Tooltip>
                        </Grid2>

                        <Grid2 size={{ xs: 12, lg: 5, md: 12 }}>
                          <Tooltip title={frightFeilds.freightMethod} arrow>
                            <Box
                              sx={{
                                display: "flex",
                                gap: "20px",
                                flexDirection: "column",
                              }}
                            >
                              <FormControl fullWidth size="small">
                                <InputLabel
                                  id="demo-simple-select-label"
                                  className={classes.labelFocused}
                                >
                                  Method
                                </InputLabel>
                                <Select
                                  sx={{
                                    fontSize: "12px",
                                    backgroundColor:
                                      frightFeilds.freightMethod !==
                                      FRIGHT_STANDARD[0]
                                        ? "#bed6e5"
                                        : "",
                                  }}
                                  name="freightMethod"
                                  onChange={(e) => handleChange(e, "F")}
                                  value={frightFeilds.freightMethod}
                                  label="Method"
                                >
                                  {FRIGHT_STANDARD.map((item, index) => (
                                    <MenuItem key={index} value={item}>
                                      {item}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Box>
                          </Tooltip>
                        </Grid2>

                        <Grid2 size={{ xs: 12, lg: 7, md: 12 }}>
                          <Box
                            sx={{
                              display: "flex",
                              gap: "5px",
                              alignItems: "center",
                              margin: "-4px 0 0 0",
                            }}
                          >
                            <Checkbox
                              disableRipple="true"
                              name={"doNotShipUps"}
                              checked={frightFeilds.doNotShipUps}
                              onChange={(e) => handleChange(e, "F")}
                            />
                            <div
                              className="text-smallest"
                              style={{
                                color: frightFeilds.doNotShipUps
                                  ? "#000000"
                                  : "lightgrey",
                              }}
                            >
                              {" "}
                              Do Not Ship Via UPS
                            </div>
                            {Boolean(frightFeilds.doNotShipUps) && (
                              <div
                                className="text-smallest"
                                style={{ color: "red", paddingLeft: "10px" }}
                              >
                                Additional charges may apply
                              </div>
                            )}
                          </Box>
                        </Grid2>
                      </Grid2>
                    </Grid2>
                  </Grid2>
                  {/* </Box> */}
                </Box>

                {frightFeilds.freightTerms ===
                  FRIGHT_TYPE[FRIGHT_TYPE.length - 1] && (
                  <Box
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      borderBottom: "1px solid #c6d8e7",
                      paddingBottom: "20px",
                      marginTop: "8px",
                      gap: "20px",
                    }}
                  >
                    {/* <Box sx={{ display: "flex" }}> */}
                    <Grid2
                      container
                      spacing={1}
                      // sx={{ display: "flex", alignItems: "center" }}
                    >
                      <Grid2 size={{ xs: 12, lg: 2, md: 12 }}>
                        <div
                          className={"text-option-grid"}
                          style={{ margin: "5px 0 0 0" }}
                        >
                          3rd Party Billing
                        </div>
                      </Grid2>

                      <Grid2 size={{ xs: 12, lg: 10, md: 12 }}>
                        <Grid2
                          container
                          spacing={1}
                          // sx={{ marginLeft: "15px", marginTop: "5px" }}
                        >
                          <Grid2 size={{ xs: 12, lg: 6, md: 12 }}>
                            <Tooltip title={frightFeilds.freightCarrier} arrow>
                              <Box>
                                <FormControl
                                  fullWidth
                                  size="small"
                                  // error={thirdPartyError.freightCarrier ? true : false}
                                >
                                  <InputLabel
                                    id="demo-simple-select-label"
                                    className={classes.labelFocused}
                                    // sx={{color : thirdPartyError.freightCarrier ?"#ef1d1d" : ""}}
                                  >
                                    Freight Carrier
                                  </InputLabel>
                                  <Select
                                    sx={{
                                      fontSize: "12px",
                                      backgroundColor:
                                        frightFeilds.freightCarrier
                                          ? "#bed6e5"
                                          : "#FFECEB",
                                    }}
                                    name="freightCarrier"
                                    onChange={(e) => handleChange(e, "F")}
                                    value={frightFeilds.freightCarrier}
                                    // error={thirdPartyError.freightCarrier}
                                    label="Freight Carrier"
                                  >
                                    <MenuItem sx={{ height: "25px" }} value="">
                                      {}
                                    </MenuItem>
                                    {THIRD_PARTY_CARRIERS.map((item) => (
                                      <MenuItem value={item.value}>
                                        {item.label}
                                      </MenuItem>
                                    ))}
                                  </Select>
                                </FormControl>
                              </Box>
                            </Tooltip>
                          </Grid2>

                          <Grid2 size={{ xs: 12, lg: 6, md: 12 }}>
                            <Tooltip
                              title={frightFeilds.thirdPartyAccountNo}
                              arrow
                            >
                              <Box
                                sx={
                                  {
                                    // display: "flex",
                                    // // flexDirection: "column",
                                    // gap: "10px",
                                    // alignItems: "center",
                                    // // marginTop: "10px",
                                  }
                                }
                              >
                                <TextField
                                  className={classes.inputFontSize}
                                  // InputLabelProps={{
                                  //   classes: {
                                  //     root: classes.labelFocused,
                                  //   },
                                  // }}
                                  sx={{
                                    ".MuiInputBase-input": {
                                      textOverflow: "ellipsis",
                                    },
                                    width: "100%",
                                    backgroundColor:
                                      frightFeilds.thirdPartyAccountNo
                                        ? "#bed6e5"
                                        : "#FFECEB",
                                  }}
                                  value={frightFeilds.thirdPartyAccountNo}
                                  name={"thirdPartyAccountNo"}
                                  onChange={(e) => handleChange(e, "F")}
                                  placeholder="Account No"
                                  // error={thirdPartyError.thirdPartyAccountNo}
                                  label="Account No *"
                                  size="small"
                                  onKeyDown={handleKeyDown}
                                />
                              </Box>
                            </Tooltip>
                          </Grid2>

                          <Grid2
                            item
                            xs={12}
                            md={12}
                            lg={12}
                            sx={{ maxWidth: "100% !important" }}
                          >
                            <Box
                              id="BillToAddress"
                              className="billToAddress"
                              tabIndex="-1"
                              onKeyDown={handleBillToAddressEnterKeyDown}
                              onClick={handleOpenAddressPopup}
                              sx={{
                                display: "flex",
                                cursor: "pointer",
                                alignItems: "center",
                              }}
                              style={{
                                border: "1px solid rgba(0, 0, 0, 0.30)",
                                height: "36px",
                                borderRadius: "4px",
                                padding: "0 0 0 10px",
                                width: "100%",
                                backgroundColor:
                                  frightFeilds.thirdPartyAddress === "" &&
                                  frightFeilds.thirdPartyCity === "" &&
                                  frightFeilds.thirdPartyState === "" &&
                                  frightFeilds.thirdPartyState === "" &&
                                  frightFeilds.thirdPartyZipCode === ""
                                    ? "#FFECEB"
                                    : "#bed6e5",
                              }}
                            >
                              {frightFeilds.thirdPartyAddress !== "" &&
                              frightFeilds.thirdPartyCity !== "" &&
                              frightFeilds.thirdPartyState !== "" &&
                              frightFeilds.thirdPartyState !== "" &&
                              frightFeilds.thirdPartyZipCode !== "" ? (
                                <>
                                  <div
                                    style={{ marginLeft: "5px" }}
                                    className={"text-smallest"}
                                  >
                                    {frightFeilds.thirdPartyAddress
                                      ? frightFeilds.thirdPartyAddress + ", "
                                      : ""}

                                    {frightFeilds.thirdPartyAddress2
                                      ? frightFeilds.thirdPartyAddress2 + ", "
                                      : ""}

                                    {frightFeilds.thirdPartyCity
                                      ? frightFeilds.thirdPartyCity + ", "
                                      : ""}

                                    {frightFeilds.thirdPartyState
                                      ? frightFeilds.thirdPartyState + ", "
                                      : ""}

                                    {frightFeilds.thirdPartyZipCode
                                      ? frightFeilds.thirdPartyZipCode
                                      : ""}
                                  </div>
                                </>
                              ) : (
                                <div
                                  style={{
                                    marginLeft: "10px",
                                    color: "lightgrey",
                                  }}
                                  className={"text-smallest"}
                                >
                                  {" "}
                                  Bill-To-Address{" "}
                                </div>
                              )}
                            </Box>
                          </Grid2>
                        </Grid2>
                      </Grid2>
                    </Grid2>
                    {/* </Box> */}
                  </Box>
                )}

                {/* pre deliver notification */}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    borderBottom: "1px solid #c6d8e7",
                    paddingBottom: "20px",
                    marginTop: "8px",
                    gap: "20px",
                  }}
                >
                  {/* <Box sx={{ display: "flex" }}> */}
                  <Grid2 container spacing={1}>
                    <Grid2 size={{ xs: 12, lg: 2, md: 12 }} margin="4px 0 0 0">
                      <div className={"text-option-grid"}>
                        {" "}
                        Pre-Delivery Notification{" "}
                      </div>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 10, md: 12 }}>
                      <Grid2 container spacing={1} marginTop="0px">
                        {/* marginLeft="45px"> */}
                        <Grid2 size={{ xs: 12, lg: 4, md: 12 }}>
                          <Tooltip title={frightFeilds.callBefore} arrow>
                            <Box
                              sx={{
                                display: "flex",
                                gap: "10px",
                                alignItems: "center",
                              }}
                            >
                              {/* <SelectField
                      name={"callBefore"}
                      onChange={(e) => handleChange(e, "F")}
                      options={CALL_BEFORE_LIST}
                      value={frightFeilds.callBefore}
                      className={classes.selectField}
                      isActivebgColor={frightFeilds.callBefore}
                      label = "Contact Time"
                    /> */}
                              <FormControl fullWidth size="small">
                                <InputLabel
                                  className={classes.labelFocused}
                                  id="demo-simple-select-label"
                                >
                                  Contact Time
                                </InputLabel>
                                <Select
                                  sx={{
                                    fontSize: "12px",
                                    backgroundColor: frightFeilds.callBefore
                                      ? "#bed6e5"
                                      : "",
                                  }}
                                  name="callBefore"
                                  onChange={(e) => handleChange(e, "F")}
                                  value={frightFeilds.callBefore}
                                  label="Contact Time"
                                >
                                  <MenuItem sx={{ height: "25px" }} value="">
                                    {}
                                  </MenuItem>
                                  {CALL_BEFORE_LIST.map((item, index) => (
                                    <MenuItem key={index} value={item}>
                                      {item}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Box>
                          </Tooltip>
                        </Grid2>
                        <Grid2 size={{ xs: 12, lg: 4, md: 12 }}>
                          <Tooltip title={frightFeilds.callBeforeContact} arrow>
                            <Box
                              sx={{
                                display: "flex",
                                gap: "10px",
                                alignItems: "center",
                                // marginTop: "10px",
                              }}
                            >
                              <TextField
                                className={classes.inputFontSize}
                                // InputLabelProps={{
                                //   classes: {
                                //     root: classes.labelFocused,
                                //   },
                                // }}
                                sx={{
                                  ".MuiInputBase-input": {
                                    textOverflow: "ellipsis",
                                  },
                                  width: "100%",
                                  backgroundColor:
                                    frightFeilds.callBeforeContact
                                      ? "#bed6e5"
                                      : frightFeilds.callBefore
                                      ? "#FFECEB"
                                      : "",
                                }}
                                disabled={!frightFeilds.callBefore}
                                placeholder="Contact"
                                name="callBeforeContact"
                                onChange={(e) => handleChange(e, "F")}
                                value={frightFeilds.callBeforeContact}
                                label="Contact"
                                size="small"
                                // error={!frightFeilds.callBeforeContact}
                                // inputProps={{
                                //   maxLength: 30,
                                // }}
                              />
                            </Box>
                          </Tooltip>
                        </Grid2>
                        <Grid2 size={{ xs: 12, lg: 4, md: 12 }}>
                          <Tooltip title={frightFeilds.callBeforePhone} arrow>
                            <Box
                              sx={{
                                display: "flex",
                                gap: "10px",
                                alignItems: "center",
                                // marginTop: "10px",
                              }}
                            >
                              <TextField
                                className={classes.inputFontSize}
                                // InputLabelProps={{
                                //   classes: {
                                //     root: classes.labelFocused,
                                //   },
                                // }}
                                sx={{
                                  width: "100%",
                                  backgroundColor: frightFeilds.callBeforePhone
                                    ? "#bed6e5"
                                    : frightFeilds.callBefore
                                    ? "#FFECEB"
                                    : "",
                                }}
                                value={formatPhoneNumber(
                                  frightFeilds.callBeforePhone
                                )}
                                disabled={!frightFeilds.callBefore}
                                placeholder="Phone"
                                name="callBeforePhone"
                                onChange={(e) => handleChange(e, "F")}
                                // inputProps={{ maxLength: 10 }}
                                label="Phone"
                                size="small"
                                // error={!frightFeilds.callBeforePhone}
                              />
                            </Box>
                          </Tooltip>
                        </Grid2>
                      </Grid2>
                    </Grid2>
                  </Grid2>
                  {/* </Box> */}
                </Box>

                {/*  ship to customers */}

                <Box
                  sx={{
                    display: "flex",
                    paddingBottom: "20px",
                    marginTop: "8px",
                    flexDirection: "column",
                  }}
                >
                  <Grid2 container spacing={1}>
                    <Grid2 size={{ xs: 12, lg: 2, md: 12 }}>
                      <div className={"text-option-grid"}>
                        Email Upon Shipment
                      </div>
                    </Grid2>
                    <Grid2 size={{ xs: 12, lg: 10, md: 12 }}>
                      <Box
                        display="flex"
                        flexDirection="column"
                        // marginTop="10px"
                      >
                        <Box
                          sx={{
                            // marginLeft: "60px",
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            height: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Checkbox
                            disableRipple="true"
                            name="isUserEmailChecked"
                            checked={frightFeilds.isUserEmailChecked}
                            onChange={(e) =>
                              handleEmailSelect(e, {
                                email: userInfo?.userEmail,
                                type: "UserEmail",
                              })
                            }
                          />

                          <div
                            style={{
                              width: "155px",
                              color: frightFeilds.isUserEmailChecked
                                ? "black"
                                : "lightgrey",
                            }}
                            className={"text-smallest"}
                          >
                            User Email
                          </div>

                          <>
                            {!isUserEmail ? (
                              <div
                                className={"text-smallest"}
                                style={{
                                  marginLeft: "20px",
                                  color: frightFeilds.isUserEmailChecked
                                    ? "#5D9ACB"
                                    : "lightgrey",
                                  cursor: frightFeilds.isUserEmailChecked
                                    ? "pointer"
                                    : "",
                                }}
                                onClick={
                                  frightFeilds.isUserEmailChecked
                                    ? () => handleClick("userEmail")
                                    : null
                                }
                              >
                                {frightFeilds?.userEmail}
                              </div>
                            ) : (
                              <Tooltip title={frightFeilds?.userEmail} arrow>
                                <TextField
                                  inputRef={userEmailRef}
                                  className={classes.inputFontSize}
                                  sx={{
                                    width: "250px",
                                    backgroundColor: frightFeilds?.userEmail
                                      ? "#bed6e5"
                                      : "",
                                  }}
                                  value={frightFeilds?.userEmail}
                                  error={
                                    emailUponShipmentError.userEmail !== ""
                                      ? emailUponShipmentError.userEmail
                                      : ""
                                  }
                                  name="userEmail"
                                  // inputProps={{
                                  //   maxLength: 30,
                                  //   style: {
                                  //     padding: "1px",
                                  //     height: "18px",
                                  //     margin: "4px",
                                  //   },
                                  // }}
                                  onChange={(e) => {
                                    setFrightFields((prev) => ({
                                      ...prev,
                                      userEmail: e.target.value,
                                    }));
                                    validateEmails({
                                      name: "userEmail",
                                      value: e.target.value,
                                    });

                                    handleSetEmailShippingField(e, "UserEmail");
                                  }}
                                  onBlur={() => setIsUserEmail(false)}
                                />
                              </Tooltip>
                            )}
                            {emailUponShipmentError.userEmail !== "" ? (
                              <span style={{ color: "red" }}>
                                {emailUponShipmentError.userEmail}
                              </span>
                            ) : (
                              ""
                            )}
                          </>
                        </Box>
                        <Box
                          sx={{
                            // marginLeft: "60px",
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            height: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Checkbox
                            disableRipple="true"
                            name="isAlt1EmailChecked"
                            checked={frightFeilds.isAlt1EmailChecked}
                            onChange={(e) =>
                              handleEmailSelect(e, {
                                email: userInfo?.alternateEmail1,
                                type: "AltEmail1",
                              })
                            }
                          />
                          <div
                            style={{
                              width: "155px",
                              color: frightFeilds.isAlt1EmailChecked
                                ? "black"
                                : "lightgrey",
                            }}
                            className={"text-smallest"}
                          >
                            Alternate Email 1
                          </div>
                          {!isAltEmail ? (
                            <div
                              className={"text-smallest"}
                              style={{
                                marginLeft: "20px",
                                color: frightFeilds.isAlt1EmailChecked
                                  ? "#5D9ACB"
                                  : "lightgrey",
                                cursor: frightFeilds.isAlt1EmailChecked
                                  ? "pointer"
                                  : "",
                              }}
                              onClick={
                                frightFeilds.isAlt1EmailChecked
                                  ? () => handleClick("altEmail")
                                  : null
                              }
                            >
                              {frightFeilds?.altEmail1}
                            </div>
                          ) : (
                            <Tooltip title={frightFeilds?.altEmail1} arrow>
                              <TextField
                                inputRef={altEmailRef}
                                className={classes.inputFontSize}
                                sx={{
                                  width: "250px",
                                  backgroundColor: frightFeilds?.altEmail1
                                    ? "#bed6e5"
                                    : "",
                                }}
                                value={frightFeilds?.altEmail1}
                                error={
                                  emailUponShipmentError.altEmail1 !== ""
                                    ? emailUponShipmentError.altEmail1
                                    : ""
                                }
                                name="altEmail1"
                                // inputProps={{
                                //   maxLength: 30,
                                //   style: {
                                //     padding: "1px",
                                //     height: "18px",
                                //     margin: "4px",
                                //   },
                                // }}
                                onChange={(e) => {
                                  setFrightFields((prev) => ({
                                    ...prev,
                                    altEmail1: e.target.value,
                                  }));
                                  validateEmails({
                                    name: "altEmail1",
                                    value: e.target.value,
                                  });
                                  handleSetEmailShippingField(e, "AltEmail1");
                                }}
                                onBlur={() => setIsAltEmail(false)}
                              />
                            </Tooltip>
                          )}
                          {emailUponShipmentError.altEmail1 !== "" ? (
                            <span style={{ color: "red" }}>
                              {emailUponShipmentError.altEmail1}
                            </span>
                          ) : (
                            ""
                          )}
                        </Box>
                        <Box
                          sx={{
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            height: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Checkbox
                            disableRipple="true"
                            name="isAlt2EmailChecked"
                            checked={frightFeilds.isAlt2EmailChecked}
                            onChange={(e) =>
                              handleEmailSelect(e, {
                                email: userInfo?.alternateEmail2,
                                type: "AltEmail2",
                              })
                            }
                          />
                          <div
                            style={{
                              width: "155px",
                              color: frightFeilds.isAlt2EmailChecked
                                ? "black"
                                : "lightgrey",
                            }}
                            className={"text-smallest"}
                          >
                            Alternate Email 2
                          </div>
                          {!isAltEmail2 ? (
                            <div
                              className={"text-smallest"}
                              style={{
                                marginLeft: "20px",
                                color: frightFeilds.isAlt2EmailChecked
                                  ? "#5D9ACB"
                                  : "lightgrey",
                                cursor: frightFeilds.isAlt2EmailChecked
                                  ? "pointer"
                                  : "",
                              }}
                              onClick={
                                frightFeilds.isAlt2EmailChecked
                                  ? () => handleClick("altEmail2")
                                  : null
                              }
                            >
                              {frightFeilds?.altEmail2}
                            </div>
                          ) : (
                            <Tooltip title={frightFeilds?.altEmail2} arrow>
                              <TextField
                                inputRef={altEmail2Ref}
                                className={classes.inputFontSize}
                                sx={{
                                  width: "250px",
                                  backgroundColor: frightFeilds?.altEmail2
                                    ? "#bed6e5"
                                    : "",
                                }}
                                value={frightFeilds?.altEmail2}
                                error={
                                  emailUponShipmentError.altEmail2 !== ""
                                    ? emailUponShipmentError.altEmail2
                                    : ""
                                }
                                name="altEmail2"
                                // inputProps={{
                                //   maxLength: 30,
                                //   style: {
                                //     padding: "1px",
                                //     height: "18px",
                                //     margin: "4px",
                                //   },
                                // }}
                                onChange={(e) => {
                                  setFrightFields((prev) => ({
                                    ...prev,
                                    altEmail2: e.target.value,
                                  }));
                                  validateEmails({
                                    name: "altEmail2",
                                    value: e.target.value,
                                  });
                                  handleSetEmailShippingField(e, "AltEmail2");
                                }}
                                onBlur={() => setIsAltEmail2(false)}
                              />
                            </Tooltip>
                          )}
                          {emailUponShipmentError.altEmail2 !== "" ? (
                            <span style={{ color: "red" }}>
                              {emailUponShipmentError.altEmail2}
                            </span>
                          ) : (
                            ""
                          )}
                        </Box>
                        <Box
                          sx={{
                            // marginLeft: "60px",
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            height: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Checkbox
                            disableRipple="true"
                            name="isCustEmailChecked"
                            checked={frightFeilds.isCustEmailChecked}
                            onChange={(e) =>
                              handleEmailSelect(e, {
                                email: customerFields.selltoContactEmail,
                                type: "CustEmail",
                              })
                            }
                            disabled={!customerFields.selltoContactEmail}
                          />
                          <div
                            style={{
                              width: "155px",
                              color: frightFeilds.isCustEmailChecked
                                ? "black"
                                : "lightgrey",
                            }}
                            className={"text-smallest"}
                          >
                            Customer Email
                          </div>

                          {!isCustomerEmail ? (
                            <div
                              className={"text-smallest"}
                              style={{
                                marginLeft: "20px",
                                color: frightFeilds.isCustEmailChecked
                                  ? "#5D9ACB"
                                  : "lightgrey",
                                cursor: frightFeilds.isCustEmailChecked
                                  ? "pointer"
                                  : "",
                              }}
                              onClick={
                                frightFeilds.isCustEmailChecked
                                  ? () => handleClick("customerEmail")
                                  : null
                              }
                            >
                              {customerFields.selltoContactEmail}
                            </div>
                          ) : (
                            <Tooltip
                              title={customerFields?.selltoContactEmail}
                              arrow
                            >
                              <TextField
                                inputRef={customerEmailRef}
                                className={classes.inputFontSize}
                                error={
                                  emailUponShipmentError.selltoContactEmail !==
                                  ""
                                    ? emailUponShipmentError.selltoContactEmail
                                    : ""
                                }
                                sx={{
                                  width: "250px",
                                  backgroundColor:
                                    customerFields?.selltoContactEmail
                                      ? "#bed6e5"
                                      : "",
                                }}
                                value={customerFields?.selltoContactEmail}
                                name="selltoContactEmail"
                                // inputProps={{
                                //   maxLength: 30,
                                //   style: {
                                //     padding: "1px",
                                //     height: "18px",
                                //     margin: "4px",
                                //   },
                                // }}
                                onChange={(e) => {
                                  setCustomersFields((prev) => ({
                                    ...prev,
                                    selltoContactEmail: e.target.value,
                                  }));
                                  validateEmails({
                                    name: "selltoContactEmail",
                                    value: e.target.value,
                                  });
                                  handleSetEmailShippingField(e, "CustEmail");
                                }}
                                onBlur={() => setIsCustomerEmail(false)}
                              />
                            </Tooltip>
                          )}
                          {emailUponShipmentError.selltoContactEmail !== "" ? (
                            <span style={{ color: "red" }}>
                              {emailUponShipmentError.selltoContactEmail}
                            </span>
                          ) : (
                            ""
                          )}
                        </Box>
                        <Box
                          sx={{
                            // marginLeft: "60px",
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            height: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Checkbox
                            disableRipple="true"
                            name="isShipToEmailChecked"
                            checked={frightFeilds.isShipToEmailChecked}
                            disabled={!shiptoFields.shiptoContactEmail}
                            onChange={(e) =>
                              handleEmailSelect(e, {
                                email: shiptoFields.shiptoContactEmail,
                                type: "ShipToEmail",
                              })
                            }
                          />
                          <div
                            style={{
                              width: "155px",
                              color: frightFeilds.isShipToEmailChecked
                                ? "black"
                                : "lightgrey",
                            }}
                            className={"text-smallest"}
                          >
                            Ship to Email
                          </div>

                          {!isShipToEmail ? (
                            <div
                              className={"text-smallest"}
                              style={{
                                marginLeft: "20px",
                                color: frightFeilds.isShipToEmailChecked
                                  ? "#5D9ACB"
                                  : "lightgrey",
                                cursor: frightFeilds.isShipToEmailChecked
                                  ? "pointer"
                                  : "",
                              }}
                              onClick={
                                frightFeilds.isShipToEmailChecked
                                  ? () => handleClick("shipToEmail")
                                  : null
                              }
                            >
                              {shiptoFields.shiptoContactEmail}
                            </div>
                          ) : (
                            <Tooltip
                              title={shiptoFields?.shiptoContactEmail}
                              arrow
                            >
                              <TextField
                                inputRef={shipToEmailRef}
                                className={classes.inputFontSize}
                                sx={{
                                  width: "250px",
                                  backgroundColor:
                                    shiptoFields?.shiptoContactEmail
                                      ? "#bed6e5"
                                      : "",
                                }}
                                value={shiptoFields?.shiptoContactEmail}
                                name="shiptoContactEmail"
                                // inputProps={{
                                //   maxLength: 30,
                                //   style: {
                                //     padding: "1px",
                                //     height: "18px",
                                //     margin: "4px",
                                //   },
                                // }}
                                error={
                                  emailUponShipmentError.shiptoContactEmail !==
                                  ""
                                    ? emailUponShipmentError.shiptoContactEmail
                                    : ""
                                }
                                helperText={
                                  emailUponShipmentError.shiptoContactEmail !==
                                  ""
                                    ? emailUponShipmentError.shiptoContactEmail
                                    : ""
                                }
                                onChange={(e) => {
                                  setShipTofields((prev) => ({
                                    ...prev,
                                    shiptoContactEmail: e.target.value,
                                  }));
                                  validateEmails({
                                    name: "shiptoContactEmail",
                                    value: e.target.value,
                                  });
                                  handleSetEmailShippingField(e, "ShipToEmail");
                                }}
                                onBlur={() => setIsShipToEmail(false)}
                              />
                            </Tooltip>
                          )}
                          {emailUponShipmentError.shiptoContactEmail !== "" ? (
                            <span style={{ color: "red" }}>
                              {emailUponShipmentError.shiptoContactEmail}
                            </span>
                          ) : (
                            ""
                          )}
                        </Box>
                        <Box
                          sx={{
                            // marginLeft: "60px",
                            display: "flex",
                            gap: "10px",
                            alignItems: "center",
                            height: "20px",
                            marginBottom: "20px",
                          }}
                        >
                          <Checkbox
                            disableRipple="true"
                            name="isLateNotificationEmailChecked"
                            checked={
                              frightFeilds.isLateNotificationEmailChecked
                            }
                            // disabled={!shiptoFields.shiptoContactEmail}
                            onChange={(e) =>
                              handleEmailSelect(e, {
                                email: frightFeilds.lateNotificationEmail,
                                type: "LateNotificationEmail",
                              })
                            }
                          />
                          <div
                            style={{
                              width: "155px",
                              color: frightFeilds.isLateNotificationEmailChecked
                                ? "black"
                                : "lightgrey",
                            }}
                            className={"text-smallest"}
                          >
                            Late Notification Email
                          </div>

                          {!islateNotificationEmail ? (
                            <div
                              className={"text-smallest"}
                              style={{
                                marginLeft: "20px",
                                color:
                                  frightFeilds.isLateNotificationEmailChecked
                                    ? "#5D9ACB"
                                    : "lightgrey",
                                cursor:
                                  frightFeilds.isLateNotificationEmailChecked
                                    ? "pointer"
                                    : "",
                              }}
                              onClick={
                                frightFeilds.isLateNotificationEmailChecked
                                  ? () => handleClick("lateNotificationEmail")
                                  : null
                              }
                            >
                              {frightFeilds.lateNotificationEmail}
                            </div>
                          ) : (
                            <Tooltip
                              title={frightFeilds?.lateNotificationEmail}
                              arrow
                            >
                              <TextField
                                inputRef={lateNotificationEmailRef}
                                className={classes.inputFontSize}
                                error={
                                  emailUponShipmentError.lateNotificationEmail !==
                                  ""
                                    ? emailUponShipmentError.lateNotificationEmail
                                    : ""
                                }
                                // helperText={
                                //   emailUponShipmentError.lateNotificationEmail !== ""
                                //     ? emailUponShipmentError.lateNotificationEmail
                                //     : ""
                                // }
                                sx={{
                                  width: "250px",
                                  backgroundColor:
                                    frightFeilds?.lateNotificationEmail
                                      ? "#bed6e5"
                                      : frightFeilds.isLateNotificationEmailChecked
                                      ? "#FFECEB"
                                      : "",
                                }}
                                value={frightFeilds?.lateNotificationEmail}
                                name="lateNotificationEmail"
                                // inputProps={{
                                //   maxLength: 30,
                                //   style: {
                                //     padding: "1px",
                                //     height: "18px",
                                //     margin: "4px",
                                //   },
                                // }}
                                onChange={(e) => {
                                  setFrightFields((prev) => ({
                                    ...prev,
                                    lateNotificationEmail: e.target.value,
                                  }));
                                  validateEmails({
                                    name: "lateNotificationEmail",
                                    value: e.target.value,
                                  });
                                  handleSetEmailShippingField(
                                    e,
                                    "LateNotificationEmail"
                                  );
                                }}
                                onBlur={() => setIsLateNotificationEmail(false)}
                              />
                            </Tooltip>
                          )}
                          {emailUponShipmentError.lateNotificationEmail !==
                          "" ? (
                            <span style={{ color: "red" }}>
                              {emailUponShipmentError.lateNotificationEmail}
                            </span>
                          ) : (
                            ""
                          )}
                        </Box>
                      </Box>
                    </Grid2>
                  </Grid2>
                </Box>
                {openPopUp && (
                  <PortalPopup
                    overlayColor="rgba(113, 113, 113, 0.3)"
                    placement="Centered"
                    onOutsideClick={() => {
                      // setOpenPopUp(false);
                      // setCustomerCodeType(null);
                    }}
                  >
                    <AddressPopup
                      frightFeilds={frightFeilds}
                      title={"3rd Party Billing"}
                      stateList={stateList}
                      handleClose={() => setOpenPopUp(false)}
                      setFrightFields={setFrightFields}
                    />
                  </PortalPopup>
                )}
              </Box>
            </Paper>
          </Grid2>
        </Grid2>
      </Box>
    </Box>
  );
};

export default Project;
