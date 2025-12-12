import React from 'react';
import { teamMembers } from '../data/appData';

const AboutUs = () => (
  <section id="nosotros" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-travesia-dark">Sobre Nosotros</h2>
      <p className="mt-4 text-lg text-travesia-gray text-center max-w-3xl mx-auto">
        En Travesía, somos un equipo de profesionales de la Psicología, Ciencias de la Educación y Comunicación Social, con la misión de acompañar de forma integral el proceso de investigación. Ofrecemos servicios a estudiantes y empresas, como talent acquisition y desarrollo de RRHH.
      </p>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {teamMembers.map((member) => (
          <div key={member.name} className="text-center">
            <img 
              src={member.img} 
              alt={`Foto de ${member.name}`}
              className="w-48 h-48 md:w-64 md:h-64 mx-auto rounded-full object-cover shadow-lg"
            />
            <h3 className="mt-6 text-2xl font-bold text-travesia-terra-cotta">{member.name}</h3>
            <p className="mt-1 text-md font-medium text-gray-700">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutUs;