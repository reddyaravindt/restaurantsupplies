import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './order.css';
import { DirectionC } from './components/DirectionC';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DirectionC />
  </StrictMode>,
);
