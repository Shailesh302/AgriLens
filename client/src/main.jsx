import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { DataProvider } from './context/DataContext'
import { LanguageProvider } from './context/LanguageContext'
import { SavedProvider } from './context/SavedContext'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <LanguageProvider>
        <SavedProvider>
          <DataProvider>
            <App />
          </DataProvider>
        </SavedProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
)
