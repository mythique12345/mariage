import React from "react";
import ReactDOM from "react-dom/client";
// Supprimez l'importation de BrowserRouter d'ici
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Ne pas inclure de <BrowserRouter> ici. App.jsx s'en charge. */}
    <App />
  </React.StrictMode>
);