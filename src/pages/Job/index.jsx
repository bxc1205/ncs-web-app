import { Box, Chip, Grid2 } from "@mui/material";
import "./style.scss";
import { useCallback, useEffect, useState } from "react";
import SearchIcon from "../../assets/img/search-normal.svg";
import { DataGridPro } from "@mui/x-data-grid-pro";
import productData from "../../data/product-data";

const gridStyle = {
  m: "0",
  ".MuiTablePagination-selectLabel": {
    margin: "0",
  },
  ".MuiTablePagination-displayedRows": {
    margin: "0",
  },
  ".css-zil1cx-MuiDataGrid-detailPanel": {
    zIndex: "0",
  },

  ".MuiDataGrid-cell--textLeft": {
    justifyContent: "center !important",
    fontSize: "12px",
  },

  "& .MuiDataGrid-columnHeaderTitleContainer": {
    justifyContent: "center !important",
  },

  " .MuiDataGrid-columnHeaderTitle": {
    fontWeight: "1000px !important",
  },

  ".MuiDataGrid-columnHeader": {
    border: "1px solid #dae7f3;",
    fontSize: `14px`,
    fontFamily: "Manrope",

    background: "#f5fbff",
    fontWeight: 600,
  },
  ".css-1iyq7zh-MuiDataGrid-columnHeaders": {
    height: "30px !important",
    maxHeight: "50px !important",
    minHeight: "50px !important",
  },

  ".MuiDataGrid-row.Mui-selected": {
    backgroundColor: "rgb(245, 251, 255)",
  },

  ".MuiDataGrid-virtualScroller": {
    "&::-webkit-scrollbar-track": {
      borderRadius: "5px",
      backgroundColor: "rgba(0, 0, 0, 0.05)",
    },

    "&::-webkit-scrollbar": {
      width: "5px",
      height: "5px",
      borderRadius: "5px",
      backgroundColor: "#DBF1FF",
    },

    "&::-webkit-scrollbar-thumb": {
      borderRadius: "5px",
      backgroundColor: "#0A87CA",

      "&:hover": {
        backgroundColor: "#0A87CA !important",
      },
    },
  },
};

const columns = [
  { field: "lineNo", headerName: "Line", width: "80px" },
  { field: "clone", headerName: "Clone", width: "80px" },
  { field: "manufactureName", headerName: "Name", width: "120px" },
  { field: "mfgModel", headerName: "Model", width: "120px" },
  { field: "quantity", headerName: "QTY", width: "120px" },
];

const Job = () => {

  const rowItems = productData;

  const [boundSearchValue, setBoundSearchValue] = useState("");
  const [searchValue, setSearchValue] = useState("");  
  const [allJobsActivate, setAllJobsActivate] = useState(true);
  const [tableRows, setTableRows] = useState(rowItems);

  const handleChange = useCallback((e) => {
    setBoundSearchValue(e.target.value);
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchValue(boundSearchValue);
    }, 2000);
    return () => {
      clearTimeout(handler);
    };
  }, [boundSearchValue]);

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
                    onChange={handleChange}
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
                  style={{
                    backgroundColor: allJobsActivate ? "#dae7f3" : "#FFFFFF",
                    cursor: "pointer",
                    color: allJobsActivate ? "#0A87CA" : "black",
                    height: "100%",
                  }}
                  label="All Jobs"
                />
              </Box>
            </Box>

            <Box
              sx={{
                width: "100%",
                // height: "58vh",
                minHeight: "58vh",
                height: "auto",
              }}
            >
              <DataGridPro sx={gridStyle} columns={columns}></DataGridPro>
            </Box>
          </Grid2>
        </div>
      </Box>
    </>
  );
};

export default Job;
