import React from "react";
import ReactDOM from "react-dom/client";
import { AuthProvider } from "@platform-demo/auth";
import { PlatformProvider } from "./context/PlatformContext";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <PlatformProvider>
        <App />
      </PlatformProvider>
    </AuthProvider>
  </React.StrictMode>
);
