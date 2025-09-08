import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './organisms/Sidebar';
import Dashboard from './pages/Dashboard';
import ConsumoListPage from './pages/ConsumoListPage';
import { Toaster } from 'react-hot-toast';
import { initTheme } from './utils/theme';

function App() {
  useEffect(() => {
    initTheme();
  }, []);
  return (
    <Router>
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <main className="flex-1 overflow-y-auto pt-0 lg:pt-0">
          <Toaster position="top-right" />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/consumos" element={<ConsumoListPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
