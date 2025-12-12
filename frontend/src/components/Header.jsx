import React from 'react';

function Header({ user, onLogout, onNavigate }) {
    return (
        <header>
            <div className="container">
                <div className="navbar">
                    <div className="logo">
                        <img src="/logo1.png" className="logo-img" alt="Diogenese Logo" />
                        <span>Diogenese</span>
                    </div>
                    <ul className="nav-links">
                        <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('home'); }}>Home</a></li>
                        <li>
                            <a href="#">Komik</a>
                            <ul className="dropdown">
                                <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('komik'); }} >List Komik </a></li>
                            </ul>
                        </li>
                        <li>
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('history'); }}>Riwayat</a>
                        </li>
                    </ul>
                    <div className="auth-buttons">
                        {user ? (
                            <>
                                <span className="username-display">{user.username}</span>
                                <button onClick={onLogout} className="btn btn-outline">Logout</button>
                            </>
                        ) : (
                            <>
                                <button onClick={() => onNavigate('login')} className="btn btn-outline">Masuk</button>
                                <button onClick={() => onNavigate('register')} className="btn btn-primary">Daftar</button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Header;
