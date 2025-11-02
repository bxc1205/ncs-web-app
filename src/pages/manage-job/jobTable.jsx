import {
  Box,
  Button,
  Chip,
  Grid2,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Select,
  TextField,
  Tooltip,
  Popover,
} from "@mui/material";

import "./style.scss";
import "./job-table.scss";
import { useCallback, useEffect, useState, useRef } from "react";
import SearchIcon from "../../assets/img/search-normal.svg";
import copyIcon from "../../assets/img/Copy.svg";
import duplicateIcon from "../../assets/img/duplicate.svg";
import peopleIcon from "../../assets/img/people.png";
import editIcon from "../../assets/img/edit.svg";
import deleteIcon from "../../assets/img/Delete.svg";
import productData from "../../data/product-data";
import manufacturerList from "../../data/manufacturers";
import productModel from "../../data/product-model";
import brandList from "../../data/brandList";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router";
import { useSaveChangesContext } from "../../context/saveChangesPopupContext";
import { tabValues } from "../../constant";
import { ROUTE_RELOAD } from "../../actions/actionType";
import getJobList from "../../api/getJobList";
import createJob from "../../api/createJob";
import deleteJob from "../../api/deleteJob";
import saveJobs from "../../api/saveJobs";

const classes = {
  customCell: {
    padding: "5px",
    border: "1px solid #dae7f3",
    // lineHeight: "1.2",
    textAlign: "center",
    fontSize: "14px",
    fontWeight: 600,
  },
  errorCell: {
    background: "red",
  },
  narrowCell: {
    width: "10px",
  },
  activeCell: {
    borderStyle: "solid",
    borderLeftWidth: "3px",
    borderLeftColor: "#0A87CA",
  },
  inputField: {
    padding: "2px",
    height: "10px",
  },
  menuPaper: {
    maxHeight: 400,
  },
};

const relativeStyle = {
  centerStyle: {
  zIndex: 100,
  alignItems: "center",
  textJustify: "center",
  opacity: 1,
  backgroundColor: "rgba(113, 113, 113, 0.3)",
  }
};

const FONT_FAMILIES = {
  regular: "Manrope",
  medium: "Manrope-Medium",
  "semi-bold": "Manrope-SemiBold",
  bold: "Manrope-Bold",
  "extra-bold": "Manrope-ExtraBold",
  light: "Manrope-Light",
  "extra-light": "Manrope-Light",
};

const JobPage = () => {
  
//  const rowItems = productData;
  const manufacturers = manufacturerList;
  const productModels = productModel;
  const brands = brandList;

  const { state, dispatch, isGlobalChangeActive } = useSaveChangesContext();

  const [tableRows, setTableRows] = useState([]);
 // const [selectedRow, setselectedRow] = useState(0);
  const [boundSearchValue, setBoundSearchValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [allJobsActivate, setAllJobsActivate] = useState(true);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [selectedRowDetails, setSelectedRowDetails] = useState({});
  const [selectedValue, setSelectedValue] = useState("");
  const [selectedRow, setSelectedRow] = useState(0);
  const [anchorPosition, setAnchorPosition] = useState({ left: 0, top: 0 });
  const [confirmDeletePopup, setConfirmDeletePopup] = useState(false);
  const [jobsPopup, setJobsPopup] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("");
  const navigate = useNavigate();

  const loadTableData = async () => {
    const apiUrl = import.meta.env.VITE_API_URL;
    const url = `${apiUrl}/api/job`;
    await fetch(url, { method: "GET" })
          .then((res) => {
            // res.json is an async call.
            const rows = res.json();
            console.log(rows);
            return rows;
          })
          .then((data) => {
            setTableRows(data);
          })
        .catch((err) => {
          console.log(err.Message);
          return null;
        });
  }

  const loadTableDataWAxios = () =>{
    // const apiUrl = import.meta.env.VITE_API_URL;
    // const url = `${apiUrl}/api/job`;
    // return axios.get(url)
    // .then(res => {
    //   setTableRows(res.data);
    //   return res.data;
    // })
    // .catch(err => {
    //   console.log(err.Message);
    //   return null;
    // });

    return getJobList(setTableRows);
  }

  const relContainerRef = useRef(null);

  const { data, isLoading, isError, refetch, error } = useQuery({
    queryKey: ["jobs]"],
    //    queryFn: loadTableData,
    queryFn: loadTableDataWAxios,
  });

  // useEffect(() => {
  // //  const apiUrl = process.env.REACT_APP_API_URL;
  //   const apiUrl = import.meta.env.VITE_API_URL;
  //   const url = `${apiUrl}/api/job`;
  //   return fetch(url, {
  //     method: "GET",
  //     headers: {
  //       Accept: "application/json",
  //     },
  //   })
  //     .then((res) => {
  //       // res.json is an async call.
  //       const rows = res.json();
  //       console.log(rows);
  //       return rows;
  //     })
  //     .then((data) => {
  //       setTableRows(data);
  //     })
  //     .catch((err) => {
  //       console.log(err.Message);
  //       return null;
  //     });
   
  // }, [])

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchValue(boundSearchValue);
    }, 2000);
    return () => {
      clearTimeout(handler);
    };
  }, [boundSearchValue]);

  // if(isLoading) return <p>Loading...</p>;
  // else if(isError) return <p>Error: {error.Message}</p>;

  const handleSearchChange = useCallback((e) => {
    setBoundSearchValue(e.target.value);
  }, []);

    useEffect(() => {
      if (searchValue) {
        const rows = tableRows.filter((item, index) => {
          return item.lineNo == searchValue;
        });

        setTableRows(rows);
      } else if (data) {
        // refetch
        refetch();
        // const rows = productData;
        // setTableRows(rows);
      }
    }, [searchValue]);



    const handleSelectedJobs = (selectedRowJobId) => {
      setSelectedRow(selectedRowJobId);

      // if (selectedRowJobIds.length === 1) {
      //   const selectedRowDetails = data?.jobHeaders.find(
      //     (item) => item.referenceNo === selectedRowJobIds[0]
      //   );
      //   setSelectedRowDetails({ ...selectedRowDetails });
      // } else {
      //   setSelectedRowDetails({});
      // }
    };

    const handleCreateJob = (e) => {
      // if (_.isEmpty(brandList?.data)) {
      //   handleCreateNewJob();
      //   // navigate(`/product/?account_no=${jobsData?.accountNo}`);
      // } else {
      //   setJobsPopup(true);
      // }

      setJobsPopup(true);

    };

  const handleClosePopover = () => {
    setIsPopoverOpen(false);
  };

  const handleOpenJob = () => {
    const row = tableRows.find((rw) => { 
      if(rw.id == selectedRow ){
        return true;
      }
      else {
        return false;
      }

    })
    if(row){
      // const url = `/project-section/${row.id}`;
      const payload = `project-section/${tabValues.PRODUCT}/${row.id}`;
      dispatch({ type: ROUTE_RELOAD, payload });
      const url = `/${state.parentValue}/${state.routeValue}`;
      navigate(url);
    }
  }

  const handleOpenJobsAction = (event) => {
    // if (!selectedRow.length) return;
    // event.preventDefault();
    const { clientX, clientY } = event;
    setAnchorPosition({ left: clientX, top: clientY });
    setIsPopoverOpen(true);
  };

    const handleChangeSelect = (event) => {
      setSelectedValue(event.target.value);
    };

    const handleChangeName = (e, id) => {
      if (e.target.name == "manufactureName") {
        setTableRows((prev) => {
          return prev.map((item) => {
            if (item.id == id) {
              const mfg = manufacturers.find((m) => m.name == e.target.value);
              return { ...item, mfgName: mfg.name };
            } else {
              return item;
            }
          });
        });
      } else if (e.target.name == "model") {
        setTableRows((prev) => {
          return prev.map((item) => {
            if (item.id == id) {
              return { ...item, mfgModel: e.target.value };
            } else {
              return item;
            }
          });
        });
      } else if (e.target.name == "quantity") {
        setTableRows((prev) => {
          return prev.map((item) => {
            if (item.id == id) {
              return { ...item, quantity: e.target.value };
            } else {
              return item;
            }
          });
        });
      }
    };

  const handleDeleteJob = () => {
    setConfirmDeletePopup(true);
    setIsPopoverOpen(false);
  };

  const handleSaveJobs = () => {
    saveJobs(tableRows, refetch);
    setIsPopoverOpen(false);
  }

  const handleConfirmDeleteJob = () => {
    // updateMutation.mutate({
    //   ids: selectedRow,
    //   modifiedBy: 3,
    // });
    deleteJob(selectedRow, refetch);
    setConfirmDeletePopup(false);
  };

    const handleSelectedBrandName = (val) => {
      setSelectedBrand(val);
    };

  const handleConfirmCreateJob = () => {
    // updateMutation.mutate({
    //   ids: selectedRow,
    //   modifiedBy: 3,
    // });
      setJobsPopup(false);

      // create job
      const date = new Date();
      const job = {
        id: 0,
        referenceNo: "101",
        lineNo: 10,
        repeatNo: "1",
        mfgName: "Pottorff",
        mfgModel: "PT-123",
        modelId: "201",
        quantity: 3,
        width: 200,
        jobStatus: "Pending",
        createdByStr: "John",
        modifiedByStr: "Steve",
        accountNo: "1",
        customerQuoteNo: "112",
        dateCreated: date.toISOString(),
      };
      createJob(job, refetch);
      // if(jobId)
      // {
      //   refetch();
      // }
  };


  return (
    <>
      <Box className="box__container__white" sx={{ margin: "40px" }}>
        <div id="table_container">
          <Grid2 className="table_container_jobs">
            <Box sx={{ display: "flex", flexDirection: "row" }}>
              <Box>
                <div className="Searchbar">
                  <img src={SearchIcon} className="svg_icons" />
                  <input
                    placeholder={"Search By Job ID,Account Etc..."}
                    value={boundSearchValue}
                    onChange={handleSearchChange}
                  />
                </div>
              </Box>
              <Box
                sx={{
                  marginLeft: "3%",
                  border: "1px solid  #dae7f3",
                  height: "44px",
                  borderRadius: "10px",
                }}
              >
                <Chip
                  onClick={() => setAllJobsActivate(true)}
                  sx={{
                    backgroundColor: allJobsActivate ? "#dae7f3" : "#FFFFFF",
                    cursor: "pointer",
                    color: allJobsActivate ? "#0A87CA" : "black",
                    height: "100%",
                  }}
                  label="All Jobs"
                />
                <Chip
                  onClick={() => setAllJobsActivate(false)}
                  sx={{
                    backgroundColor: !allJobsActivate ? "#dae7f3" : "#FFFFFF",
                    cursor: "pointer",
                    color: !allJobsActivate ? "#0A87CA" : "black",
                    height: "100%",
                  }}
                  label="My Jobs"
                />
              </Box>
              <Box sx={{ width: "20%", marginLeft: "2%" }}>
                <Select
                  value={selectedValue}
                  sx={{
                    minWidth: 150,
                    height: "70%",
                    borderRadius: "10px",
                    "& fieldset": { border: "1px solid  #dae7f3" },
                    fontSize: "13px",
                  }}
                  onChange={handleChangeSelect}
                  displayEmpty
                >
                  <MenuItem sx={{ fontSize: "12px", lineHeight: 1 }} value="">
                    All
                  </MenuItem>
                  <MenuItem
                    sx={{ fontSize: "12px", lineHeight: 1 }}
                    value="Multiple"
                  >
                    Multiple
                  </MenuItem>
                  <MenuItem
                    sx={{ fontSize: "12px", lineHeight: 1 }}
                    value="Order"
                  >
                    Order
                  </MenuItem>
                  <MenuItem
                    sx={{ fontSize: "12px", lineHeight: 1 }}
                    value="Quote"
                  >
                    Quote
                  </MenuItem>
                </Select>
              </Box>
              <Box
                sx={{
                  marginLeft: "auto",
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: "20px",
                  marginRight: "3px",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    gap: "10px",
                    marginRight: "20px",
                    alignContent: "center",
                    cursor: "pointer",
                  }}
                  onClick={(e) => handleCreateJob(e)}
                >
                  <div>
                    <img
                      style={{ width: "14px", height: "20px" }}
                      src="add.svg"
                    />
                  </div>
                  <div
                    style={{
                      color: "#000000",
                      fontSize: "14px",
                      fontWeight: "600",
                      fontFamily: "Manrope",
                    }}
                  >
                    New Job
                  </div>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    gap: "10px",
                    alignContent: "center",
                    cursor: selectedRow > 0 ? "pointer" : "",
                  }}
                  onClick={selectedRow > 0 ? handleOpenJobsAction : null}
                >
                  <div>
                    <img
                      style={{ width: "16px", height: "20px" }}
                      src="check.svg"
                    />
                  </div>

                  <div
                    style={{
                      color: selectedRow > 0 ? "#000000" : "lightgray",
                      fontSize: "14px",
                      fontWeight: "600",
                      fontFamily: "Manrope",
                    }}
                  >
                    <Tooltip
                      title={!selectedRow > 0 ? "Please select a row" : ""}
                      arrow
                    >
                      Action
                    </Tooltip>
                  </div>
                </Box>
              </Box>
            </Box>

            <Box>
              <TableContainer
                className="card CustomScrollbar"
                sx={{
                  borderRadius: "10px",
                  overflow: "auto",
                  maxHeight: "500px",
                }}
              >
                <Table>
                  <TableHead>
                    <TableRow className="tableRow">
                      <TableCell
                        sx={{ width: "3%" }}
                        className="customCell"
                      ></TableCell>
                      <TableCell
                        sx={{ width: "10%" }}
                        className="customCell"
                        colSpan={2}
                      >
                        Specified
                      </TableCell>
                      <TableCell
                        sx={{ width: "5%" }}
                        className="customCell"
                        colSpan={2}
                      >
                        Dimensions
                      </TableCell>
                    </TableRow>
                    <TableRow
                      className="tableRow"
                      sx={{ background: "#f5fbff" }}
                    >
                      <TableCell className="customCell">Line</TableCell>
                      <TableCell className="customCell">Clone</TableCell>
                      <TableCell
                        sx={{ width: "125px" }}
                        className="customCell"
                        colSpan={1}
                      >
                        Name
                      </TableCell>
                      <TableCell
                        sx={{ width: "125px" }}
                        className="customCell"
                        colSpan={1}
                      >
                        Model
                      </TableCell>
                      <TableCell className="customCell" colSpan={1}>
                        QTY
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    {tableRows &&
                      tableRows.map((item, index) => {
                        return (
                          <TableRow
                            className="tableRow"
                            onClick={() => handleSelectedJobs(item.id)}
                            key={index}
                            sx={{
                              background:
                                selectedRow === item.id ? "#f5fbff " : "",
                            }}
                          >
                            <TableCell className="customCell">
                              {item.lineNo}
                            </TableCell>
                            <TableCell className="customCell">
                              {item.referenceNo}
                            </TableCell>
                            <TableCell className="customCell">
                              <Select
                                name="manufactureName"
                                onChange={(e) => handleChangeName(e, item.id)}
                                style={{ width: "150px", height: "50px" }}
                                sx={{
                                  border: "none",
                                  "& fieldset": { border: "none" },
                                }}
                                value={item.mfgName}
                                MenuProps={{
                                  classes: { paper: classes.menuPaper },
                                }}
                              >
                                <MenuItem disabled>Manufacture Name</MenuItem>
                                {manufacturerList &&
                                  manufacturerList.map((it, index) => {
                                    return (
                                      <MenuItem
                                        key={it.id}
                                        value={it.name}
                                        name={it.name}
                                      >
                                        {it.name}
                                      </MenuItem>
                                    );
                                  })}
                              </Select>
                            </TableCell>
                            <TableCell className="customCell">
                              <Select
                                name="model"
                                onChange={(e) => handleChangeName(e, item.id)}
                                style={{ width: "150px", height: "50px" }}
                                sx={{
                                  border: "none",
                                  "& fieldset": { border: "none" },
                                }}
                                value={item.mfgModel}
                                MenuProps={{
                                  classes: { paper: classes.menuPaper },
                                }}
                              >
                                <MenuItem disabled>Product Model</MenuItem>
                                {productModels &&
                                  productModels.map((it, index) => {
                                    return (
                                      <MenuItem
                                        key={it.model}
                                        value={it.model}
                                        name={it.model}
                                      >
                                        {it.model}
                                      </MenuItem>
                                    );
                                  })}
                              </Select>
                            </TableCell>
                            <TableCell className="customCell">
                              <TextField
                                sx={{
                                  width: "100%",
                                  border: "none",
                                  "& fieldset": { border: "none" },
                                }}
                                color="primary"
                                variant="outlined"
                                onChange={(e) => handleChangeName(e, item.id)}
                                name="quantity"
                                id="quantity"
                                size="small"
                                margin="none"
                                value={item.quantity}
                                slotProps={{
                                  style: {
                                    height: "10px ",
                                    border: "none",
                                  },
                                }}
                              />
                            </TableCell>
                          </TableRow>
                        );
                      })}
                  </TableBody>
                </Table>
              </TableContainer>
              {isPopoverOpen && (
                <Popover
                  open={isPopoverOpen}
                  onClose={handleClosePopover}
                  anchorReference="anchorPosition"
                  anchorPosition={anchorPosition}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "left",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "left",
                  }}
                  // classes={{ root: classes.root }}
                  sx={{ borderRadius: "20px !important" }}
                >
                  <Box
                    className="box__container"
                    sx={{
                      width: "100%",
                      display: "flex",
                      flexDirection: "column",
                      gap: "5px",
                      cursor: "pointer",
                    }}
                  >
                    {selectedRow > 0 && (
                      <>
                        <Box
                          className={selectedRow == 0 ? "disabledButton" : ""}
                          sx={{
                            display: "flex",
                            gap: "15px",
                            fontSize: "14px",
                          }}
                          onClick={null}
                        >
                          <div>
                            <img src={copyIcon} />
                          </div>
                          Duplicate - Entire Job
                        </Box>

                        <Box
                          className={selectedRow == 0 ? "disabledButton" : ""}
                          sx={{
                            display: "flex",
                            gap: "15px",
                            fontSize: "14px",
                          }}
                          onClick={handleSaveJobs}
                        >
                          <img src={duplicateIcon} />
                          <div> Save Jobs</div>
                        </Box>
                      </>
                    )}

                    <Box
                      onClick={handleDeleteJob}
                      sx={{
                        display: "flex",
                        gap: "15px",
                        alignItems: "center",
                        borderBottom: "1px solid var(--blue-300)",
                        paddingBottom: "10px",
                        fontSize: "14px",
                      }}
                    >
                      <div>
                        <img src={deleteIcon} />
                      </div>
                      Delete
                    </Box>

                    {selectedRow > 0 && (
                      <>
                        <Box
                          className={
                            selectedRow > 1 ? classes.disabledButton : ""
                          }
                          sx={{
                            display: "flex",
                            gap: "15px",
                            fontSize: "14px",
                          }}
                          onClick={handleOpenJob}
                        >
                          <div>
                            <img src={peopleIcon} />
                          </div>
                          Open Job
                          {/* Make
                          {!selectedRowDetails.isPublic ? "Public" : "Private"} */}
                        </Box>
                      </>
                    )}
                  </Box>
                </Popover>
              )}
            </Box>
          </Grid2>
          {jobsPopup && (
            <div>
              <div
                className="portalPopupOverlay"
                style={relativeStyle.centerStyle}
              >
                <div
                  ref={relContainerRef}
                  id="select_brand_popup"
                  className="select_brand_popup"
                >
                  <div className="frame-group">
                    <div className="frame-container">
                      <div className="select-brand-wrapper">
                        <div className="select-brand">Select Brand</div>
                      </div>
                      <img
                        onClick={() => setJobsPopup(false)}
                        className="charmcross-icon"
                        alt="Test"
                        src="charmcross.svg"
                      />
                    </div>
                    <div className="brand-name-parent">
                      <div
                        className="select-brand"
                        style={{ padding: "5px 0 0 0" }}
                      >
                        Brand Name
                      </div>
                      <div className="chip-parent">
                        {brands.map((brand, index) => {
                          return (
                            <div
                              key={index}
                              className={
                                selectedBrand === brand.name ? "chip" : "chip1"
                              }
                              onClick={() =>
                                handleSelectedBrandName(brand.name)
                              }
                            >
                              <div className="select-brand">{brand.name}</div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <div className="select_brand_button_parent">
                    <div className="button" onClick={() => setJobsPopup(false)}>
                      <div className="select-brand">Cancel</div>
                    </div>
                    <div className="button1" onClick={handleConfirmCreateJob}>
                      <div className="text1">Create a New Job</div>
                      <div className="button-child" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {confirmDeletePopup && (
            <div
              className="portalPopupOverlay"
              style={{
                zIndex: 100,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(113, 113, 113, 0.3)",
              }}
            >
              <div
                ref={relContainerRef}
                sx={{ opacity: 1, position: "absolute" }}
              >
                <Box className="delete__confirm__popup">
                  <Box className="delete__header__popup box__bottom__container">
                    <Box>Delete Jobs</Box>
                    <Box>
                      <img
                        onClick={() => setConfirmDeletePopup(false)}
                        className="charmcross-icon"
                        alt=""
                        src="/charmcross.svg"
                      />
                    </Box>
                  </Box>
                  <Box className="delete__body__popup">
                    <div
                      className="text-small "
                      sx={{
                        fontFamily: FONT_FAMILIES["regular"],
                      }}
                    >
                      Are you sure you want to delete selected jobs?
                    </div>
                  </Box>

                  <Box
                    sx={{
                      display: "flex",
                      gap: "20px",
                      justifyContent: "center",
                    }}
                  >
                    <Button onClick={() => setConfirmDeletePopup(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleConfirmDeleteJob}>Delete</Button>
                  </Box>
                </Box>
              </div>
            </div>
          )}
        </div>
      </Box>
    </>
  );
}

export default JobPage;