import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';

import Navbar from './component/Navbar';
import Header from './component/Header';
import Second from './component/Second';
import Main from './component/Main';
import Wathsapp from './component/Wathsapp';
import Footer from './component/Footer';

import AboutPage from './pages/about';
import Mission from './pages/mission';
import Vision from './pages/vision';
import Purchase from './pages/purchase';
import Cards from './pages/cards';
import Rental from './pages/rental';
import Event from './pages/event';
import Boot from './pages/boot';
import JobOffer from './pages/joboffer';
import Contact from './pages/contact';


function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="App" style={{ minHeight: '100vh', position: 'relative' }}>
          <Navbar />

          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Header />
                  <Second />
                  <Main />
                </>
              }
            />

            <Route
              path="/about"
              element={
                <>
                  <AboutPage />
                  <Mission />
                  <Vision />
                  <Second />
                </>
              }
            />

            <Route
              path="/purchase"
              element={
                <>
                  <Purchase />
                  <Cards />
                  <Second />
                </>
              }
            />

            <Route
              path="/rental"
              element={
                <>
                  <Rental />
                  <Second />
                </>
              }
            />

            <Route
              path="/events"
              element={
                <>
                  <Event />
                  <Boot />
                </>
              }
            />

            <Route path="/joboffer" element={<JobOffer />} />
            <Route path="/job-offer" element={<JobOffer />} />
            <Route path="/contact" element={<Contact />} />
        
          </Routes>

          <Wathsapp />
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;