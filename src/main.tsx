import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4000,
        style: {
          background: '#0F2040',
          color: '#E8F1F8',
          border: '1px solid #1A3560',
          borderRadius: '12px',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px',
        },
        success: {
          iconTheme: { primary: '#00C896', secondary: '#0F2040' },
        },
        error: {
          iconTheme: { primary: '#E53E3E', secondary: '#0F2040' },
        },
      }}
    />
  </StrictMode>,
)
