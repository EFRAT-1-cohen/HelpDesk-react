import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './context/AuthContext'
import { TicketsProvider } from './context/TicketsContext'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <TicketsProvider>
        <App />
      </TicketsProvider>
    </AuthProvider>
  </StrictMode>,
)
