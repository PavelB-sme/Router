import  HomePage from './components/HomePage/HomePage.jsx';
import  DriftPage  from './components/DriftPage/DriftPage.jsx';
import  TimeAttackPage from './components/TimeAttackPage/TimeAttackPage.jsx';
import ForzaPage from './components/ForzaPage/ForzaPage.jsx';
import Menu from './components/Menu/Menu.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import React from 'react';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Menu />
        <div className="page">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/drift" element={<DriftPage />} />
            <Route path="/timeattack" element={<TimeAttackPage />} />
            <Route path="/forza" element={<ForzaPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
