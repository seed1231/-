import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/atlas.css';
import './styles/googlemap.css';
import './styles/schematic.css';
import './styles/brochure.css';
import './styles/itinerary.css';
import './styles/awwwards.css';
import './styles/mobile.css';
import App from './App';
import { ShoppingMapProvider } from './components/ShoppingMap';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShoppingMapProvider><App /></ShoppingMapProvider>
  </StrictMode>
);
