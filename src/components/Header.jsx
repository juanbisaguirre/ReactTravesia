import React, { useState } from 'react';
import { navLinks } from '../data/appData';
import { Menu, X } from './Icons';

const Header = ({ onNavClick, currentPage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (pageId) => {
    onNavClick(pageId);
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50 font-sans">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        
        {/* --- CAMBIO AQUÍ --- */}
        {/* Reemplazamos el texto "Travesía" por la imagen del logo */}
        <a href="#home" onClick={() => handleLinkClick('home')} className="flex-shrink-0">
          <img 
            src="/branding/logo-color.png" 
            alt="Logo Travesía Asesoría en Investigación" 
            className="h-10 w-auto" // Podés ajustar esta altura (h-10) si es muy grande o chica
          />
        </a>
        
        {/* Navegación Desktop */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => { e.preventDefault(); handleLinkClick(link.id); }}
              className={`font-medium text-travesia-gray hover:text-travesia-terra-cotta transition duration-300 ${currentPage === link.id ? 'text-travesia-terra-cotta' : ''}`}
            >
              {link.title}
            </a>
          ))}
          <button
            onClick={() => handleLinkClick('contacto')}
            className="px-5 py-2 bg-travesia-terra-cotta text-white rounded-full font-bold hover:bg-opacity-90 transition duration-300"
          >
            Contacto
          </button>
        </div>

        {/* Botón Menú Móvil */}
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-travesia-dark">
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Menú Móvil */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg absolute top-20 left-0 w-full z-40">
          <div className="flex flex-col space-y-4 p-5">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.id); }}
                className="font-medium text-travesia-gray hover:text-travesia-terra-cotta transition duration-300"
              >
                {link.title}
              </a>
            ))}
            <button
              onClick={() => handleLinkClick('contacto')}
              className="px-5 py-2 bg-travesia-terra-cotta text-white rounded-full font-bold hover:bg-opacity-90 transition duration-300 text-center"
            >
              Contacto
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;