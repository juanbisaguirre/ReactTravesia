import React, { useState } from 'react';
import { servicesData } from '../data/appData';
import { Wallet } from '@mercadopago/sdk-react';

const Services = () => {
  const [preferenceId, setPreferenceId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const handlePurchase = async (service) => {
    setIsLoading(true);
    setError(null);
    setPreferenceId(null);
    setSelectedServiceId(service.id);

    try {
      // --- INTEGRACIÓN DE BACKEND AQUÍ ---
      // Esta es la llamada a tu endpoint de backend.
      // Asegúrate de que el backend esté corriendo y este endpoint exista.
      const response = await fetch('/api/create_preference', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: service.name,
          quantity: 1,
          price: service.price,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al crear la preferencia de pago.');
      }

      const result = await response.json();
      
      // El código de tu backend devuelve un objeto con la propiedad 'id'
      if (result.id) {
        setPreferenceId(result.id);
      } else {
        throw new Error('Respuesta inválida del servidor.');
      }

    } catch (err) {
      console.error(err);
      setError('No se pudo iniciar el pago. Inténtalo de nuevo.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="servicios" className="py-20 bg-travesia-cultured">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-travesia-dark">Nuestros Servicios</h2>
        <p className="mt-4 text-lg text-travesia-gray text-center max-w-2xl mx-auto">
          Explorá nuestros paquetes de asesoría académica y servicios corporativos.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service) => (
            <div key={service.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
              <img src={service.img} alt={service.name} className="w-full h-48 object-cover" />
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-travesia-dark">{service.name}</h3>
                <p className="mt-2 text-travesia-gray flex-grow">{service.description}</p>
                <span className="mt-4 text-3xl font-bold text-travesia-mandarin">
                  ${new Intl.NumberFormat('es-AR').format(service.price)}
                </span>
                
                <button
                  onClick={() => handlePurchase(service)}
                  disabled={isLoading && selectedServiceId === service.id}
                  className="mt-6 w-full px-6 py-3 bg-travesia-terra-cotta text-white rounded-full font-bold hover:bg-opacity-90 transition duration-300 disabled:bg-gray-400"
                >
                  {isLoading && selectedServiceId === service.id ? 'Generando...' : 'Contratar Servicio'}
                </button>

                {/* Área de error y botón de pago */}
                <div className="mt-4 text-center">
                  {error && selectedServiceId === service.id && (
                    <p className="text-red-600">{error}</p>
                  )}
                  
                  {/* El SDK de Mercado Pago renderizará el botón aquí */}
                  {preferenceId && selectedServiceId === service.id && (
                    <div className="mt-4 mp-wallet-container">
                      <Wallet initialization={{ preferenceId: preferenceId }} />
                    </div>
                  )}
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;