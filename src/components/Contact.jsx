import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(''); // 'enviando', 'exito', 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('enviando');

    // --- INTEGRACIÓN DE BACKEND AQUÍ ---
    // Esta es la parte que necesita un endpoint en tu backend
    // Por ejemplo, un endpoint '/api/send-email' que use Nodemailer o Resend.
    
    // try {
    //   const response = await fetch('/api/send-email', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(formData),
    //   });
    //   if (response.ok) {
    //     setStatus('exito');
    //     setFormData({ name: '', email: '', message: '' });
    //   } else {
    //     setStatus('error');
    //   }
    // } catch (error) {
    //   setStatus('error');
    // }

    // Simulación de éxito (reemplazar con el fetch real)
    console.log("Formulario enviado (simulación):", formData);
    setTimeout(() => {
      setStatus('exito');
      setFormData({ name: '', email: '', message: '' });
      
      // Limpiar mensaje de éxito después de 3 seg
      setTimeout(() => setStatus(''), 3000);
    }, 1000);
  };

  return (
    <section id="contacto" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-travesia-dark">Contacto</h2>
        <p className="mt-4 text-lg text-travesia-gray text-center max-w-2xl mx-auto">
          ¿Tenés una consulta? Envianos tu mensaje y te responderemos a la brevedad.
        </p>
        
        <form onSubmit={handleSubmit} className="mt-12 max-w-lg mx-auto bg-gray-50 p-8 rounded-lg shadow-md">
          <div className="mb-6">
            <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-2">Nombre</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-travesia-terra-cotta" 
              required 
            />
          </div>
          <div className="mb-6">
            <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-travesia-terra-cotta" 
              required 
            />
          </div>
          <div className="mb-6">
            <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-2">Mensaje</label>
            <textarea 
              id="message" 
              name="message" 
              rows="5"
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-travesia-terra-cotta" 
              required
            ></textarea>
          </div>
          <button 
            type="submit" 
            disabled={status === 'enviando'}
            className="w-full px-8 py-3 bg-travesia-mandarin text-white rounded-full font-bold text-lg hover:bg-opacity-90 transition duration-300 disabled:bg-gray-400"
          >
            {status === 'enviando' ? 'Enviando...' : 'Enviar Mensaje'}
          </button>

          {status === 'exito' && <p className="mt-4 text-green-600 font-bold text-center">¡Mensaje enviado con éxito!</p>}
          {status === 'error' && <p className="mt-4 text-red-600 font-bold text-center">Hubo un error. Intentalo de nuevo.</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;