import { Box, Grid2 } from "@mui/material";
import "./style.scss";
import PortorffLogo from "../../assets/img/PottorffSPECs.svg";
import profileIcon from "../../assets/img/Profile.svg";
import reereshIcon from "../../assets/img/REeresh.svg";
import Text from "../../components/Text";
import InputField from "../../components/TextField/TextField";
import Carousel from "../../components/Carousel";
import JobManageTableImage from "../../assets/img/job-mange-table.png";
import imageIcon1 from "../../assets/img/carousel1.png";
import imageIcon2 from "../../assets/img/carousel2.png";
import imageIcon3 from "../../assets/img/carousel3.png";
import imageIcon4 from "../../assets/img/carousel4.png";
import { useEffect, useState } from "react";
import GeneralButton from "../../components/Button";
import { useFormik } from "formik";
// import { makeStyles } from "@mui/styles";
import * as Yup from "yup";
import signin from "../../api/signin";
import { useNavigate } from "react-router";

const imagesArr = [
  JobManageTableImage,
  imageIcon1,
  imageIcon2,
  imageIcon3,
  imageIcon4,
];

// const useStyles = makeStyles({
//   input: {
//     "&::placeholder": {
//       marginLeft: "30px",
//     },
//   },
// });

const classes = {
  input: {
    "&::placeholder": {
      marginLeft: "30px",
    },
  },
  textField: "",
};

const validationSchema = Yup.object({
  userName: Yup.string().required("Name is required"),
  password: Yup.string().required("Password is required"),
});

const Login = () => {
  //  const [userName, setUserName] = useState('');
  //  const [password, setPassword] = useState("");
  // const [users, setUsers] = useState([]);
  const [loginError, setLoginError] = useState("");
  const [user, setUser] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const userName = localStorage.getItem("user");
    if(userName != null){
      // already login
      navigate("/home");
    }
    else if (user != "") {
      // first time login
      localStorage.setItem("user", user);
      navigate("/home");
    }
  }, [user, loginError]);

  const handleSubmit1 = (values) => {
    alert(JSON.stringify(values, null, 2));
  };

  const handleChange = (event) => {
    if (event.target.name == "userName") {
      setUserName(event.target.value);
    } else if (event.target.name == "password") {
      setPassword(event.target.value);
    }
  };

  const onClickSubmit = async (event) => {
    event.preventDefault();

    signin(formik.values.userName, formik.values.password, setLoginError);

    // const response = await fetch("http://localhost:3001/users");
    // if (!response.ok) {
    //   throw new Error(`HTTP error! status: ${response.status}`);
    // }

    // const json = await response.json();
    // setUsers(json);

    // const user = users.find((u) => {
    //   console.log(u);
    //   return u.login == userName && u.password == password;
    // });
    // if (user) {
    //   console.log(user);
    // } else {
    //   console.log("Invalid user or password");
    // }
  };
  //    const classes = useStyles();

  const formik = useFormik({
    initialValues: { userName: "", password: "" },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // alert(JSON.stringify(values, null, 2));
      signin(values.userName, values.password, setUser, setLoginError);
    },
  });

  return (
    <Box
      className="box__container__login"
      sx={{ background: "#FFFFFF !important" }}
    >
      <Box
        sx={{
          flexGrow: 1,
          margin: "30px",
          display: "flex",
          flexDirection: "column",
          gap: "25px",
        }}
      >
        <Box
          className="welcome_login_gird"
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: "25px",
            width: "60%",
          }}
        >
          <Text
            style={{
              margin: "10px",
              color: "#FFFFFF",
              fontSize: "20px",
              fontFamily: 500,
            }}
          >
            Login with company registered domain
          </Text>
          <img style={{ width: "95%" }} src={PortorffLogo} />
        </Box>
        <Box>
          <form onSubmit={formik.handleSubmit}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: "25px",
                width: "60%",
              }}
            >
              <Box>
                <InputField
                  onChange={formik.handleChange}
                  sx={{
                    width: "60%",
                    "& fieldset": { borderRadius: "10px" },
                  }}
                  classes={{ input: classes.input }}
                  placeholder="User Name"
                  name="userName"
                  value={formik.values.userName}
                  error={
                    formik.touched.userName && Boolean(formik.errors.userName)
                  }
                  helperText={formik.errors.userName}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <img
                          src={profileIcon}
                          color="action"
                          sx={{ fontSize: 20 }}
                        />
                      ),
                      classes: { input: classes.input },
                    },
                  }}
                />
              </Box>
              <Box>
                <InputField
                  onChange={formik.handleChange}
                  sx={{ width: "60%", "& fieldset": { borderRadius: "10px" } }}
                  classes={{ input: classes.input }}
                  placeholder="Password"
                  name="password"
                  type="Password"
                  value={formik.values.password}
                  error={
                    formik.touched.password && Boolean(formik.errors.password)
                  }
                  helperText={formik.errors.password}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <img
                          src={reereshIcon}
                          color="action"
                          sx={{ fontSize: 20 }}
                        />
                      ),
                      classes: { input: classes.input },
                    },
                  }}
                />
              </Box>
              <Box>
                <GeneralButton type="submit">Submit</GeneralButton>
              </Box>
            </Box>
          </form>
        </Box>
        {loginError && (
          <Box>
            <p>{loginError}</p>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Login;
