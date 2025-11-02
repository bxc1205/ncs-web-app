import { Tab, Tabs } from "@mui/material";

const TabsRouting = ({ handleTabChange, queryParams }) => {
  return (
    <Tabs
      value={state?.routeValue?.replace(/\//g, "")}
      onChange={handleChange}
      aria-label="disabled tabs example"
      sx={{ indicator: customTabsIndicatorStyle }}
      centered={false}
    >
      <Tab label="Product" value={tabValues.PRODUCT} style={customTabStyle} />
      <Tab label="Project" value={tabValues.PROJECT} style={customTabStyle} />
      <Tab label="Summary" value={tabValues.SUMMARY} style={customTabStyle} />
      <Tab label="Transmit" value={tabValues.TRANSMIT} style={customTabStyle} />
    </Tabs>
  );
};