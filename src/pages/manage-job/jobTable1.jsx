import { Box, Chip, Grid2 } from "@mui/material";
import "./style.scss";
import "./job-table.scss";
import Searchbar from "../../components/Searchbar"
import { useCallback, useEffect, useState } from "react";
import TableSection from "../table/table";

const JobPage1 = () => {

  
  const [boundSearchValue, setBoundSearchValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [allJobsActivate, setAllJobsActivate] = useState(true);

  useEffect(() => {
    // const handler = setTimeout(() => {
    //   setSearchValue(boundSearchValue);
    // }, 2000);
    // return () => {
    //   clearTimeout(handler);
    // };
  }, [boundSearchValue]);

  const handleChange = useCallback((e) => {
    setBoundSearchValue(e.target.value);
  }, []);

  return (
    <>
      <Box className="box__container__white" sx={{ margin: "40px" }}>
        <div id="table_container">
          <Grid2 className="table_container_jobs">
            <Box sx={{ display: "flex", flexDirection: "row" }}>
              <Box>
                <Searchbar
                  placeholder={"Search By Job ID,Account Etc..."}
                  onChange={handleChange}
                  value={boundSearchValue}
                />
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

            <Box>
              <TableSection searchLineNo={searchValue}></TableSection>
            </Box>
          </Grid2>
        </div>
      </Box>
    </>
  );
}

export default JobPage1;