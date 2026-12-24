import React from "react";
import { createRoot } from "react-dom/client";
import ToysHub from "./toyshub/ToysHub";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ToysHub />
  </React.StrictMode>
);
