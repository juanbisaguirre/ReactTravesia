// --- DATOS DE LA APLICACIÓN ---

export const navLinks = [
  { id: 'home', title: 'Home' },
  { id: 'nosotros', title: 'Sobre Nosotros' },
  { id: 'servicios', title: 'Nuestros Servicios' },
  { id: 'testimonios', title: 'Testimonios' },
  { id: 'faq', title: 'FAQs' },
];

export const teamMembers = [
  // --- Socias Fundadoras ---
  { name: 'Aldana Ligorria', role: 'Directora Ejecutiva (CEO)', img: '/team/aldana.jpg' },
  { 
    name: 'Florencia Diaz', 
    role: 'Gerente Organizacional y RRHH', 
    img: '/team/florencia.JPG' // <-- ¡ARREGLADO!
  },
  { name: 'Carla Marengo', role: 'Gerente Metodológica', img: '/team/carla.jpg' },

  // --- Equipo Adicional ---
  { name: 'Morena', role: 'Recursos Humanos', img: '/team/morena.jpg' },
  { name: 'Agustín', role: 'Asesor Metodológico', img: '/team/agustin.jpg' },
  { name: 'Mariano', role: 'Asesor Cuantitativo', img: '/team/mariano.jpg' },
  { name: 'Emma', role: 'Asesor Metodológico', img: '/team/emma.jpg' },
];

// --- DATOS DEL E-COMMERCE ---
export const servicesData = [
  {
    id: 's1',
    name: 'Asesoría de Tesis Grado',
    description: 'Acompañamiento integral desde el planteamiento del problema hasta la defensa final.',
    price: 15000, // Precio en ARS
    // VOLVEMOS AL PLACEHOLDER ORIGINAL
    img: 'https://placehold.co/400x300/FCE5AC/ED8343?text=Servicio+1'
  },
  {
    id: 's2',
    name: 'Servicio de Talent Acquisition',
    description: 'Selección de personal y desarrollo de equipos para tu empresa.',
    price: 50000, // Precio en ARS
    // VOLVEMOS AL PLACEHOLDER ORIGINAL
    img: 'https://placehold.co/400x300/FCE5AC/ED8343?text=Servicio+2'
  },
  {
    id: 's3',
    name: 'Corrección de Estilo y Normas APA',
    description: 'Revisión y ajuste profesional de tu documento final.',
    price: 8000, // Precio en ARS
    // VOLVEMOS AL PLACEHOLDER ORIGINAL
    img: 'https://placehold.co/400x300/FCE5AC/ED8343?text=Servicio+3'
  },
];

export const testimonialsData = [
  { quote: "El acompañamiento fue clave. Entendieron mi idea y me guiaron paso a paso. ¡100% recomendados!", author: "María P.", project: "Tesis de Posgrado" },
  { quote: "Excelente el servicio de RRHH. Encontraron el perfil exacto que necesitábamos para la empresa.", author: "Juan M.", project: "Gerente de IT" },
];

export const faqData = [
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos Mercado Pago, Transferencia Bancaria (Santander y CVU) y Tarjetas de Crédito (Visa, Mastercard, Amex)." },
  { q: "¿Cómo es la modalidad de trabajo?", a: "Optamos por una modalidad híbrida, priorizando la virtualidad para optimizar tu tiempo, pero siempre con un vínculo personalizado y cálido." },
  { q: "¿Solo trabajan con tesis?", a: "No. Si bien es nuestro fuerte, también ofrecemos servicios a empresas, como selección de personal (talent acquisition) y capacitaciones para el área de RRHH." },
];