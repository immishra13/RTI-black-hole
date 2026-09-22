import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RtiProvider } from './context/RtiContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { AppRoutes } from './routes/AppRoutes';
import './styles/global.css';

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <RtiProvider>
          <div className="app-layout" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />
            <main style={{ flex: 1 }}>
              <AppRoutes />
            </main>
            <Footer />
          </div>
        </RtiProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
