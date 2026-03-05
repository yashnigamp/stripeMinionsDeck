import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ATTPackets from './ATTPackets.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ATTPackets />
  </StrictMode>
)
