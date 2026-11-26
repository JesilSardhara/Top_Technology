import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './website/Common/Header';
import Footer from './website/Common/Footer';
import Home from './website/Common/pages/Home';
import About from './website/Common/pages/About';
import Service from './website/Common/pages/Service';
import Office from './website/Common/pages/Office';
import Testimonial from './website/Common/pages/Testimonial';
import Contact from './website/Common/pages/Contact';

function App() {
  return (
    <BrowserRouter>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/service" element={<Service />} />
          <Route path="/office" element={<Office />} />
          <Route path="/testimonial" element={<Testimonial />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;