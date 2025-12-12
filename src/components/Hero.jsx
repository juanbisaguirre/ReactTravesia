import React from 'react';

const Hero = ({ onNavClick }) => (
  <section id="home" className="pt-20 bg-travesia-cultured">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 grid md:grid-cols-2 gap-8 items-center">
      
      {/* Columna de Texto (sin cambios) */}
      <div className="text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-bold text-travesia-dark leading-tight">
          En Travesía te acompañamos a materializar tus ideas.
        </h1>
        <p className="mt-6 text-lg text-travesia-gray">
          Guía profesional y personalizada para tu tesis, proyectos académicos y servicios corporativos.
        </p>
        <button
          onClick={() => onNavClick('servicios')}
          className="mt-8 px-8 py-3 bg-travesia-mandarin text-white rounded-full font-bold text-lg hover:bg-opacity-90 transition duration-300"
        >
          Ver Nuestros Servicios
        </button>
      </div>
      
      {/* Columna de Imagen (Modificada) */}
      <div className="hidden md:block">
        <img 
          // --- RUTA CORREGIDA ---
          // La foto está en /team/ según tu captura
          src="/team/hero-equipo.jpg" 
          alt="Equipo Ejecutivo de Travesía"
          className="rounded-lg shadow-xl w-full h-full object-cover"
        />
      </div>
    </div>
  </section>
);

export default Hero;