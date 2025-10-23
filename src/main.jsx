import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

import { CssVarsProvider } from "@mui/joy/styles"; // ✅ Joy provider
import CssBaseline from "@mui/joy/CssBaseline";     // optional

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CssVarsProvider defaultMode="system">
      <CssBaseline />
      <App />
    </CssVarsProvider>
  </React.StrictMode>
);
