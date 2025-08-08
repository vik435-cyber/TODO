import { createRoot } from 'react-dom/client'
import React from 'react'
import './index.css'
import App from './App.jsx'
import Forground from './component/forground.jsx'
import Baground from './component/baground.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Baground/>
    <Forground/>
  </React.StrictMode>,
)
