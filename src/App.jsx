import React, { useState, useRef } from 'react';

// Importamos todos los componentes que creaste
import Header from './components/Header';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  // Estado para saber qué sección está activa (para el Header)
  const [currentPage, setCurrentPage] = useState('home');

  // Creamos "Refs" para cada sección, para poder hacer scroll
  const refs = {
    home: useRef(null),
    nosotros: useRef(null),
    servicios: useRef(null),
    testimonios: useRef(null),
    faq: useRef(null),
    contacto: useRef(null),
  };

  // Función que maneja el scroll
  const handleNavClick = (pageId) => {
    // El -80 es por la altura del header fijo (h-20 en tu Header.jsx)
    const offset = 80; 
    
    if (refs[pageId].current) {
      const top = refs[pageId].current.getBoundingClientRect().top + window.scrollY - offset;
      
      window.scrollTo({
        top: top,
        behavior: 'smooth',
      });
      setCurrentPage(pageId);
    }
  };

  // Renderizamos todas las secciones
  // Pasamos la 'ref' y la función 'handleNavClick' a los componentes que lo necesitan
  return (
    <>
      <Header onNavClick={handleNavClick} currentPage={currentPage} />
      
      {/* Usamos <main> y envolvemos cada sección con un div 
        al que le asignamos la 'ref' correspondiente 
      */}
      <main>
        <div ref={refs.home}>
          <Hero onNavClick={handleNavClick} />
        </div>
        
        <div ref={refs.nosotros}>
          <AboutUs />
        </div>
        
        <div ref={refs.servicios}>
          <Services />
        </div>
        
        <div ref={refs.testimonios}>
          <Testimonials />
        </div>
        
        <div ref={refs.faq}>
          <FAQ />
        </div>
        
        <div ref={refs.contacto}>
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;