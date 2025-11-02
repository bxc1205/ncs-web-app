import { Box, Grid2 } from "@mui/material";
import './style.scss';
import PortorffLogo from "../../assets/img/PottorffSPECs.svg";
import Text from "../../components/Text";
import Carousel from "../../components/Carousel";
import JobManageTableImage from "../../assets/img/job-mange-table.png";
import imageIcon1 from "../../assets/img/carousel1.png";
import imageIcon2 from "../../assets/img/carousel2.png";
import imageIcon3 from "../../assets/img/carousel3.png";
import imageIcon4 from "../../assets/img/carousel4.png";

const imagesArr = [
  JobManageTableImage,
  imageIcon1,
  imageIcon2,
  imageIcon3,
  imageIcon4,
];

const Login1 = () => {

    return (
      <Box
        className="box__container__login"
        sx={{ background: "#FFFFFF !important" }}
      >
        <Box sx={{ flexGrow: 1, margin: "30px" }}>
          <Grid2 container spacing={2}>
            <Grid2
              size={{ xs: 6, md: 6 }}
              className="welcome_login_gird"
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Box>
                <Text font="bold" style={{ "font-size": 20, color: "#ffffff" }}>
                  Welcome Back
                </Text>
                <Text style={{ "font-size": 20, color: "#ffffff" }}>To</Text>
                <img style={{ width: "95%" }} src={PortorffLogo} />
              </Box>
              <Box>
                <Carousel images={imagesArr} />
              </Box>
            </Grid2>
            <Grid2
              size={{ xs: 6, md: 6 }}
              sx={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: "20px",
              }}
            ></Grid2>
          </Grid2>
        </Box>
      </Box>
    );
}

export default Login1;