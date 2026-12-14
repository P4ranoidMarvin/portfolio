import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";
import PersianApp from "./PersianApp.jsx";

const path = window.location.pathname;

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {path.endsWith("/fa") || path.endsWith("/fa/")
      ? <PersianApp />
      : <App />}
  </React.StrictMode>
);