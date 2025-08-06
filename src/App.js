import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import URLShortener from './pages/URLShortener';
import Stats from './pages/Stats';
import RedirectHandler from './pages/RedirectHandler';
import './index.css';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<URLShortener />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/:shortCode" element={<RedirectHandler />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
