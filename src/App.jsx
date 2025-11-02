// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Box } from "@mui/material";
import "./App.css";
import ErrorBoundary from "./components/Errorboundary";
import {
  Navigate,
  Route,
  Router,
  Routes,
  useLocation,
  useNavigate,
} from "react-router";
import Login from "./pages/Login";
import JobTable from "./pages/manage-job/jobTable.jsx";
import ProjectScreen from "./pages/project-section/index.jsx";
import Product from "./pages/project-section/product/index.jsx";
import Project from "./pages/project-section/project/index.jsx";
import Navbar from "./pages/navbar/index.jsx";
import checkLogin from "./actions/checkLogin.jsx";
import { useEffect } from "react";

const Home = () => {
  return <Navigate to="/manage-job" replace />;
};

function App() {
  const location = useLocation();
  const hideMenu = location.pathname === "/login";

  const navigate = useNavigate();
  // navigate("/login");
  // window.location.pathname = "/login";

  useEffect(() => {
    if (!hideMenu) {
      checkLogin(navigate);
    }
  
  }, [navigate]);

  return (
    <>
      <ErrorBoundary>
        <Box>
          {!hideMenu && <Navbar />}

          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/manage-job" element={<JobTable />} />
            {/* <Route path="/project-section/:jobId" element={<ProjectScreen />}> */}
            <Route path="/project-section" element={<ProjectScreen />}>
              <Route path="product" element={<Product />} />
              <Route path="project" element={<Project />} />
            </Route>
            {/* <Route path="/project-section/:jobId" element={<ProjectScreen />} /> */}
          </Routes>
        </Box>
      </ErrorBoundary>
    </>
  );

  /*
  const [count, setCount] = useState(0)


  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
    */
}

export default App;
