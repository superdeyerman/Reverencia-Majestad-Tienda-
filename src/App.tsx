/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { CustomCursor, Navbar, Footer } from './components/Layout';
import { CartDrawer } from './components/CartDrawer';
import { Home } from './pages/Home';
import { AdminDashboard } from './pages/Admin';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white selection:bg-gold-500/30 selection:text-gold-900">
      <Navbar />
      {children}
      <Footer />
      <CartDrawer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/" element={
            <MainLayout>
              <Home />
            </MainLayout>
          } />
        </Routes>
      </Router>
    </AppProvider>
  );
}
