import React from 'react'
import ReactDOM from 'react-dom/client'
// 1. Importa el INICIALIZADOR de Mercado Pago
import { initMercadoPago } from '@mercadopago/sdk-react'

// 2. Importa el CSS de Tailwind
import './index.css'

// 3. Importa tu App principal
import App from './App'

// ¡IMPORTANTE! Reemplazá esto con tu Public Key de Mercado Pago
const YOUR_PUBLIC_KEY = 'TEST-xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx';

// 4. Se inicializa el SDK ANTES de renderizar la app
initMercadoPago(YOUR_PUBLIC_KEY, { locale: 'es-AR' });

// 5. Renderizamos la app (ya sin el wrapper)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)