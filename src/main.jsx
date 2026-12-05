import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Inicio from './pages/Inicio';
import Template from './template/template';
import Blog1 from './pages/blog1';
import Blog2 from './pages/blog2';
import Blog3 from './pages/blog3';
import Blog4 from './pages/blog4';
import Blog5 from './pages/blog5';
import Blog6 from './pages/blog6';
import Blog7 from './pages/blog7';
import Blog8 from './pages/blog8';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
      <Route path="/" element={<Template />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/blog1" element={<Blog1 />} />
        <Route path="/blog2" element={<Blog2 />} />
        <Route path="/blog3" element={<Blog3 />} />
        <Route path="/blog4" element={<Blog4 />} />
        <Route path="/blog5" element={<Blog5 />} />
        <Route path="/blog6" element={<Blog6 />} />
        <Route path="/blog7" element={<Blog7 />} />
        <Route path="/blog8" element={<Blog8 />} />
      </Route>
      
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
