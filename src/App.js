import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import WatchMatch from './pages/WatchMatch';
import { LivePage, SchedulePage, ResultsPage, LeaguesPage } from './pages/SimplePages';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live" element={<LivePage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="/leagues" element={<LeaguesPage />} />
          <Route path="/match/:id" element={<WatchMatch />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
