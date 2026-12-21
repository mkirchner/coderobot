import { createRoot } from 'react-dom/client'
import App from './app/App'
import { loadProfiles } from './app/storage'

const root = createRoot(document.getElementById('root')!)
loadProfiles().then(profiles => root.render(<App initial={profiles} />))
