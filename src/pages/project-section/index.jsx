import { Navigate, Outlet, useLocation, useNavigate, useParams } from "react-router";
import moment from "moment";
import "./style.scss";
import "../../components/header.scss";
import {
  Box,
  Card,
  CardContent,
  Grid2,
  Popover,
  Typography,
  Tooltip,
  Divider,
  Tabs,
  Tab,
  useTheme,
} from "@mui/material";
import { useState, useEffect, useRef } from "react";
// import jobDetail from "../../data/jobDetailList";
import { useSaveChangesContext } from "../../context/saveChangesPopupContext";
import { tabValues } from "../../constant";
import {
  ROUTE_RELOAD,
} from "../../actions/actionType";
import getJob from "../../api/getJob";
import getProduct from "../../api/getProduct";

const customTabStyle = {
  fontFamily: "Manrope",
  fontSize: "14px",
  margin: 0,
  textTransform: "none",
  padding: "12px 16px 12px 8px",
  alignItems: "flex-start",
  color: "0A87CA",
};


const customTabsIndicatorStyle = {
  style: {
  display: "flex",
  justifyContent: "center",
  backgroundColor: "transparent",
  "& > span": {
    width: "50%",
    backgroundColor: "currentColor",
    maxWidth: 40,
  },
}
};

const ProjectScreen = () => {
  const projectFields = {
    projectName: "PT-124",
    projectLocation: "",
    customerQuoteNo: "112",
  };
  const theme = useTheme();
  const color = theme.palette.primary.main;
  const jobTotal = 0;
  // let {jobId} = useParams();
  // if(!jobId)
  // {
  //   jobId = 1;
  // }
  const {pathname} = useLocation();
  //   const jobs = jobDetail;
  // const data = jobs.find((job) => job.id == jobId);

  const token = `sssss`;

  const { state, dispatch, isGlobalChangeActive } = useSaveChangesContext();

  //  const [queryParams, setQueryParams] = useState(
  //    new URLSearchParams(location.search)
  //  );
//  const [data, setData] = useState(job);
  const [jobId, setJobId] = useState(state.jobId);
  const [job, setJob] = useState(null);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [anchorPosition, setAnchorPosition] = useState({ left: 0, top: 0 });
  const navigate = useNavigate();
  const location = useLocation();

//  const jobId = queryParams.get("jobId");

  //  useEffect(() => {
  //    setQueryParams(new URLSearchParams(location.search));
  //  }, [location.search]);

  const handleOpenQuotePopover = (event) => {
    const { clientX, clientY } = event;
    setAnchorPosition({ left: clientX, top: clientY });
    setPopoverOpen(true);
    setAnchorEl(event.currentTarget);
  };

    const handleClose = () => {
      // if (buttonRef.current) {
      //   buttonRef.current.focus(); // Move focus back to the button
      // }      
      setPopoverOpen(false);
      setAnchorEl(null);
    };

  const handleTabChange = () => {};

    const handleOpenGlobalChangeMenuPopup = (event) => {
      // if (selectedIndex === null) return;
      // setGlobalTableRows([...tableRows]);
      // setPristineTableRows([...tableRows]);
      // setOpenGlobalChangeMenuPopup(true);
      // setOpenWebsiteAnchorEl(event.target);
    };

  const handleTabClick = payload => {
    dispatch({ type: ROUTE_RELOAD, payload: `project-section/${payload}` });
    // navigate(`/project-section/:${jobId}/${payload}`);
    navigate(`/${state.parentValue}/${payload}`);


  }

  useEffect(() => {
    getJob(jobId, setJob);
  }, [jobId]);

  return (
    <Box>
      <Card className="project-card" variant="outlined">
        <CardContent className="project-bar">
          <Grid2 className="project_grid" gap={2}>
            <Grid2 size={{ xs: 6 }} className="project_section_container">
              <Typography
                sx={{ fontSize: 14, cursor: "pointer", marginBottom: "0px" }}
                color={color}
                gutterBottom
                onClick={handleOpenQuotePopover}
              >
                {job?.jobStatus === "" && `Job #: ${jobId}`}
                {job?.jobStatus == "Quote" && `Ship #: ${jobId}`}
              </Typography>
              {popoverOpen && (
                <Popover
                  open={popoverOpen}
                  anchorEl={anchorEl}
                  onClose={handleClose}
                  anchorReference="anchorPosition"
                  anchorPosition={anchorPosition}
                  sx={{ top: "26px" }}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "left",
                  }}
                  // slotProps={{
                  //   direction: "down",
                  //   transition: "Slide",
                  //   transitionDuration: 500,
                  // }}
                >
                  <Box
                    className="box__container"
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: "100px",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        className={"text-small"}
                        style={{ color: "#5C6B79" }}
                      >
                        Entered by
                      </div>
                      <div
                        className={"text-small"}
                        style={{ color: "#15191C" }}
                      >
                        {job.createdByStr}
                      </div>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        gap: "100px",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        className={"text-small"}
                        style={{ color: "#5C6B79" }}
                      >
                        Last Modified by
                      </div>
                      <div
                        className={"text-small"}
                        style={{ color: "#15191C" }}
                      >
                        {job.modifiedByStr}
                      </div>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        gap: "100px",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        className={"text-small"}
                        style={{ color: "#5C6B79" }}
                      >
                        Job Account
                      </div>
                      <div
                        className={"text-small"}
                        style={{ color: "#15191C" }}
                      >
                        {job.accountNo}
                      </div>
                    </Box>
                    {job.jobStatus === "Order" && (
                      <Box
                        sx={{
                          display: "flex",
                          gap: "100px",
                          justifyContent: "space-between",
                        }}
                      >
                        <div
                          className={"text-small"}
                          style={{ color: "#5C6B79" }}
                        >
                          Quote No
                        </div>
                        <div
                          className={"text-small"}
                          style={{ color: "#15191C" }}
                        >
                          {job.customerQuoteNo}
                        </div>
                      </Box>
                    )}
                    <Box
                      sx={{
                        display: "flex",
                        gap: "100px",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        className={"text-small"}
                        style={{ color: "#5C6B79" }}
                      >
                        Created Date
                      </div>
                      <div
                        className={"text-small"}
                        style={{ color: "#15191C" }}
                      >
                        {job.dateCreated}
                      </div>
                    </Box>
                  </Box>
                </Popover>
              )}
              <Divider orientation="vertical" flexItem />
              <div
                className="quote-id-container"
                style={{ width: "auto", color: "#00000099", fontSize: "14px" }}
              >
                <Typography>
                  {projectFields.projectName
                    ? projectFields.projectName
                    : "Project Name"}
                </Typography>
              </div>
              <Divider orientation="vertical" flexItem />
              <div color="text.secondary" className="quote-id-container">
                <Typography
                  color="text.secondary"
                  className="quote-id2"
                >{`Customer ID: `}</Typography>
                <Typography color="text.secondary" className="div386">
                  C-35980
                </Typography>
              </div>
              <Divider orientation="vertical" flexItem />
              <div className="job-total-container">
                <Typography className="quote-id2">{`Job Total : `}</Typography>
                <Typography className="div386">${jobTotal}</Typography>
              </div>
            </Grid2>
            <Grid2 size={{ xs: 12 }}>
              <Box display="flex" justifyContent="flex-end">
                <div className="component-422">
                  <div className="hr-group">
                    <div className="quote-id2">24 Hr</div>
                    <div className="div391">$ 0</div>
                  </div>
                  <div className="component-432">
                    <div className="quote-id2">3 Day</div>
                    <div className="div391">$0</div>
                  </div>
                  <div className="component-432">
                    <div className="quote-id2">7 Day</div>
                    <div className="div391">$ 0</div>
                  </div>
                  <div className="frame-parent46">
                    <div className="iconlytwo-tonecalendar-container">
                      <img
                        className="iconlytwo-tonecalendar4"
                        alt=""
                        src="/iconlytwotonecalendar2.svg"
                      />
                      <div className="qsp-special-container">
                        <div className="quote-id2">QSP Special</div>
                        <div className="div394">MM/DD/YYYY</div>
                      </div>
                    </div>
                    <div className="div395">$.......</div>
                  </div>
                </div>
              </Box>
            </Grid2>
          </Grid2>
        </CardContent>
        <CardContent className="project-bar" sx={{ marginTop: "5px" }}>
          <Grid2 className="project_grid" gap={2}>
            <Grid2 size={{ xs: 6 }} className="project_section_container">
              <Tabs
                value={state?.routeValue?.replace(/\//g, "")}
                onChange={handleTabChange}
                aria-label="disabled tabs example"
                sx={{ indicator: customTabsIndicatorStyle.style }}
                centered={false}
              >
                <Tab
                  label="Product"
                  value={tabValues.PRODUCT}
                  style={customTabStyle}
                  onClick={() => handleTabClick(tabValues.PRODUCT)}
                />
                <Tab
                  label="Project"
                  value={tabValues.PROJECT}
                  style={customTabStyle}
                  onClick={() => handleTabClick(tabValues.PROJECT)}
                />
                <Tab
                  label="Summary"
                  value={tabValues.SUMMARY}
                  style={customTabStyle}
                />
                <Tab
                  label="Transmit"
                  value={tabValues.TRANSMIT}
                  style={customTabStyle}
                />
              </Tabs>
            </Grid2>
            <Grid2 size={{ xs: 6 }}>
              <Box display="flex" justifyContent="flex-end">
                <div className="right-action-icon">
                  {pathname.includes("product") && (
                    <div className="global-model-change">
                      {!isGlobalChangeActive && (
                        <Tooltip title="Global Change" arrow>
                          <img
                            style={{ cursor: "pointer" }}
                            onClick={handleOpenGlobalChangeMenuPopup}
                            className="ionearth-outline-icon"
                            alt="website-icon"
                            src="/ionearthoutline.svg"
                          />
                        </Tooltip>
                      )}
                    </div>
                  )}
                </div>
              </Box>
            </Grid2>
          </Grid2>
        </CardContent>
      </Card>
      <Outlet context={{jobId}} />
    </Box>
  );
}

export default ProjectScreen;