import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Inicio from './pages/Inicio';
import Template from './template/template';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Template />}>
        <Route path="/" element={<Inicio />} />
        {/* <Route path="/blog1" element={<Inicio />} /> */}
      </Route>
      
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
