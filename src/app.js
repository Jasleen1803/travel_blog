import React from "react";
import { Routes, Route } from "react-router-dom";
import Homepage from "./components/homepage";
import Peru from "./components/peru";
import Brazil from "./components/brazil";
import "./index.css";

function App() {
  return (
    <div className="font-sans">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/peru" element={<Peru />} />
        <Route path="/brazil" element={<Brazil />} />
      </Routes>
    </div>
  );
}

export default App;