import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App' // Hapus .js nya, biarkan Vite yang mencari App.tsx

// TypeScript butuh '!' untuk memastikan elemen root tidak null
const rootElement = document.getElementById('root')!;

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)