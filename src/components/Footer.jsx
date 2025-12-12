import React from 'react';
import { Mail, Phone, MapPin } from './Icons';

const Footer = () => (
  <footer className="bg-travesia-dark text-gray-300 font-sans">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
      
      {/* Columna 1: Logo e Info */}
      <div>
        {/* --- CAMBIO AQUÍ --- */}
        {/* Reemplazamos el H3 por la imagen del logo en blanco */}
        <img 
          src="/branding/logo-white.png" 
          alt="Logo Travesía" 
          className="h-14 w-auto mb-4" // Podés ajustar esta altura (h-14)
        />
        <p className="text-gray-400">Acompañamiento integral para tus proyectos académicos y corporativos.</p>
      </div>

      {/* Columna 2: Contacto Rápido */}
      <div>
        <h4 className="text-xl font-bold text-white mb-4">Contacto</h4>
        <ul className="space-y-3">
          <li className="flex items-center">
            <Mail className="w-5 h-5 mr-3 text-travesia-terra-cotta" />
            {/* OJO: El email 'travesía' con tilde puede dar problemas. 
                Considera usar 'travesia.tesis@gmail.com' si es posible. */}
            <a href="mailto:travesía.tesis@gmail.com" className="hover:text-white">travesía.tesis@gmail.com</a>
          </li>
          <li className="flex items-center">
            <Phone className="w-5 h-5 mr-3 text-travesia-terra-cotta" />
            <span>+54 9 261 614-4344</span>
          </li>
          <li className="flex items-center">
            <MapPin className="w-5 h-5 mr-3 text-travesia-terra-cotta" />
            <span>Hipolito Irigoyen 148, Godoy Cruz, Mendoza</span>
          </li>
        </ul>
      </div>

      {/* Columna 3: Links y Redes */}
      <div>
        <h4 className="text-xl font-bold text-white mb-4">Redes Sociales</h4>
        <ul className="space-y-3">
          <li><a href="https://www.instagram.com/travesia_investigacion/" target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a></li>
          <li><a href="#" className="hover:text-white">LinkedIn</a></li> {/* REEMPLAZAR # CON LINK REAL */}
        </ul>
      </div>
    </div>
    
    {/* Barra Legal Inferior */}
    <div className="bg-black/20 py-6">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400 text-sm">
        <p>© 2025 TRAVESÍA INVESTIGACIONES CIENTÍFICAS S.A.S. | CUIT: 30718679016</p>
        
        {/* --- CORRECCIÓN AQUÍ --- */}
        {/* Cambiamos <pr> por <p> */}
        <p className="mt-2">
          <a href="#terminos" className="hover:text-white mx-2">Términos y Condiciones</a> 
          | 
          <a href="#privacidad" className="hover:text-white mx-2">Política de Privacidad</a>
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;