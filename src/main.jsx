import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { StrictMode } from 'react'
import { TarefaProvider } from './context/TarefaContext'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <TarefaProvider>
            <App />
        </TarefaProvider>
    </StrictMode>
)
