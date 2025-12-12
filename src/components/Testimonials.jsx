import React from 'react';
import { testimonialsData } from '../data/appData';

const Testimonials = () => (
  <section id="testimonios" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl md:text-4xl font-bold text-center text-travesia-dark">Lo que dicen nuestros clientes</h2>
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonialsData.map((testimonial) => (
          <div key={testimonial.author} className="bg-travesia-white-chocolate p-8 rounded-lg border-l-4 border-travesia-terra-cotta shadow-sm">
            <p className="text-lg italic text-gray-700">"{testimonial.quote}"</p>
            <h4 className="mt-6 text-xl font-bold text-travesia-dark">- {testimonial.author}</h4>
            <span className="text-md text-gray-600">{testimonial.project}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;