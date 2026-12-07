import React from "react";
import { Route, Routes, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Hearsay from "./pages/Hearsay.jsx";
import Counsel from "./pages/Counsel.jsx";
import Parley from "./pages/Parley.jsx";


const App = () => (
  <div style={{ textAlign: "center", display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <header className='header' style={{ fontFamily: 'serif' }}>
      <p>The</p>
      <h1 className='title'>Uncertain Times</h1>
    </header>
    <Header />
    <Routes>
      <Route path="/" element={<Hearsay />} />
      <Route path="/counsel" element={<Counsel />} />
      <Route path="/parley" element={<Parley />} />
    </Routes>
  </div>
);

export default App;