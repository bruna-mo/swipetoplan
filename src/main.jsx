import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./index.css";

import Onboarding from "./pages/Onboarding.jsx";
import Setup from "./pages/Setup.jsx";
import Invite from "./pages/Invite.jsx";
import Game from "./pages/Game.jsx";
import Results from "./pages/Results.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/setup" element={<Setup />} />
        <Route path="/invite" element={<Invite />} />
        <Route path="/game" element={<Game />} />
        <Route path="/results" element={<Results />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
