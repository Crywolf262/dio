import React from 'react';

function Footer({ onNavigate }) {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <h3>Diogonese</h3>
                        <p>Tempat terbaik untuk menemukan komik, manhwa, dan manga yang sesuai dengan selera Anda.</p>
                        <div className="social-links">
                            <a href="#"><i className="fab fa-facebook-f"></i></a>
                            <a href="#"><i className="fab fa-twitter"></i></a>
                            <a href="#"><i className="fab fa-instagram"></i></a>
                            <a href="#"><i className="fab fa-youtube"></i></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h3>Kategori</h3>
                        <ul>
                            <li><a href="#">Action</a></li>
                            <li><a href="#">Drama</a></li>
                            <li><a href="#">Horror</a></li>
                            <li><a href="#">Adventure</a></li>
                            <li><a href="#">Historical</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>Tentang</h3>
                        <ul>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('history'); }}>Riwayat</a></li>
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('kami'); }}>Tentang Kami</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>Legal</h3>
                        <ul>
                            <li><a href="#">Terms of Use</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                        </ul>
                    </div>
                </div>

                <div className="copyright">
                    <p>&copy; 2025 Diogenese, All Rights Reserved</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
