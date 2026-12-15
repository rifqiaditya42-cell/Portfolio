import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import '@fontsource/geist/400.css';
import '@fontsource/geist/500.css';
import '@fontsource/geist/600.css';
import '@fontsource/geist-mono/400.css';
import './styles.css';
import Layout from './components/Layout.jsx';
import Home from './pages/Home.jsx';
import WorkDetail from './pages/WorkDetail.jsx';
import { startSmoothScroll } from './motion.js';

if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
startSmoothScroll();

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="work/:id" element={<WorkDetail />} />
          <Route path="*" element={<WorkDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
