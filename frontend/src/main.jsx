import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

console.log("main.jsx loaded");

try {
  const rootEl = document.getElementById("root");
  if (!rootEl) throw new Error("#root element not found");

  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  console.log("React render succeeded");
} catch (err) {
  console.error("React render failed:", err);
  const rootEl = document.getElementById("root");
  if (rootEl) {
    rootEl.innerHTML = `<div style="padding:16px;background:#fee;border:1px solid #f99;border-radius:8px;color:#900;"><strong>Render error:</strong> ${err.message}</div>`;
  }
}