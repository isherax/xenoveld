import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/barlow-condensed/latin-700.css'
import '@fontsource-variable/manrope'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './index.css'
import './ui/console.css'
import { loadSave } from './persistence/save'
import Console from './ui/Console'

const session = loadSave()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Console initialSession={session} />
  </StrictMode>,
)
