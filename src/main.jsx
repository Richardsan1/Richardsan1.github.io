import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Inicio from './pages/Inicio';
import Template from './template/template';
import Blog1 from './pages/blog1';
import Blog2 from './pages/blog2';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Template />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/blog1" element={<Blog1 />} />
        <Route path="/blog2" element={<Blog2 />} />
      </Route>
      
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
