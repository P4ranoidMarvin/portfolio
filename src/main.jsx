import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import PersianApp from "./PersianApp.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {
      window.location.pathname.startsWith("/fa") 
      ? <PersianApp /> 
      : <App />
    }
  </React.StrictMode>
);