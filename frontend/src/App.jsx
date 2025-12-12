import React, { useState } from 'react';
import axios from 'axios';
import './styles/Original.css';

import Header from './components/Header';
import Footer from './components/Footer';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import History from './pages/History';
import Komik from './pages/Komik';
import Kami from './pages/Kami';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setCurrentPage('home');
  };

  const handleNavigate = (page) => {
    // Protect history page - require login
    if (page === 'history' && !user) {
      alert('Silakan login terlebih dahulu untuk melihat riwayat');
      setCurrentPage('login');
      return;
    }
    setCurrentPage(page);
  };

  return (
    <div className="app">
      {/* Show header and footer only on non-auth pages */}
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Header user={user} onLogout={handleLogout} onNavigate={handleNavigate} />
      )}

      <main className="main-content">
        {currentPage === 'login' && (
          <Login
            onLogin={handleLogin}
            onSwitchToRegister={() => setCurrentPage('register')}
          />
        )}
        {currentPage === 'register' && (
          <Register
            onRegister={handleRegister}
            onSwitchToLogin={() => setCurrentPage('login')}
          />
        )}
        {currentPage === 'home' && <Home user={user} />}
        {currentPage === 'komik' && <Komik user={user} />}
        {currentPage === 'kami' && <Kami user={user} />}
        {currentPage === 'history' && <History user={user} />}
      </main>

      {/* Show footer only on non-auth pages */}
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Footer onNavigate={handleNavigate} />
      )}
    </div>
  );
}

export default App;
