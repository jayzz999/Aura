import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { PrivacyProvider } from './contexts/PrivacyContext'
import './index.css'
import App from './App.tsx'
import { PhoneMotionClient } from './components/PhoneMotionClient'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <PrivacyProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/phone" element={<PhoneMotionClient />} />
          </Routes>
        </BrowserRouter>
      </PrivacyProvider>
    </GoogleOAuthProvider>
  </StrictMode>,
)
