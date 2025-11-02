import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import "./global.scss";
import App from './App.jsx'
import { createTheme, CssBaseline, StyledEngineProvider, ThemeProvider } from '@mui/material'
import { BrowserRouter } from 'react-router';
import { SaveChangesPopUpProvider } from './context/saveChangesPopupContext.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const muiTheme = createTheme({
  palette: { mode: "light"},
  typography: { fontFamily: "Manrope"},
});

// create one instance
const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SaveChangesPopUpProvider>
      <BrowserRouter>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={muiTheme}>
            <CssBaseline />
            <QueryClientProvider client={queryClient}>
              <App />
            </QueryClientProvider>
          </ThemeProvider>
        </StyledEngineProvider>
      </BrowserRouter>
    </SaveChangesPopUpProvider>
  </StrictMode>
);
