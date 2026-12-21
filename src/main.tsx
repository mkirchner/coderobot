import { createRoot } from 'react-dom/client'
import App from './app/App'
import { loadProfile } from './app/storage'
import './app/app.css'

const root = createRoot(document.getElementById('root')!)
loadProfile().then(profile => root.render(<App initial={profile} />))
