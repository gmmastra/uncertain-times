import React, { useRef } from 'react';
import { Route, Routes, useNavigate } from "react-router-dom";
import './App.css';
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Hearsay from "./pages/Hearsay.jsx";
import Counsel from "./pages/Counsel.jsx";
import Parley from "./pages/Parley.jsx";
import welcome from "./assets/sfx/welcome.mp3";


export default function App() {

  const audioRef = useRef(null);
  const navigate = useNavigate();

  const handleClick = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(welcome);
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => { });
    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <header className='header' style={{ fontFamily: 'serif' }}>
        <p>The</p>
        <a onClick={handleClick} style={{ textDecoration: 'none' }}><h1 className='title'>Uncertain Times</h1></a>
      </header>
      <Header />
      <Routes>
        <Route path="/" element={<Hearsay />} />
        <Route path="/counsel" element={<Counsel />} />
        <Route path="/parley" element={<Parley />} />
      </Routes>
      <Footer />
    </div>
  );
}