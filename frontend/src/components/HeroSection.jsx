import React from 'react';

function HeroSection() {
    const scrollToQuiz = (e) => {
        e.preventDefault();
        const quizSection = document.getElementById('quiz-section');
        if (quizSection) {
            quizSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero">
            <div className="container">
                <h1>Website Terbaik Mendapatkan Rekomendasi</h1>
                <p>
                    Diogonese adalah tempat terbaik untuk menemukan komik, manhwa, dan manga yang cocok banget dengan selera kamu.
                    Cari berdasarkan genre, tipe, atau yang lagi populer, dan temukan bacaan yang nggak bakal bikin kecewa.
                </p>
                <p>
                    Di Diogonese, kami bantu kamu untuk nggak salah pilih bacaan lagi. Dengan rekomendasi yang pas,
                    kamu bisa langsung menikmati komik yang sesuai minat tanpa harus buang waktu cari-cari.
                </p>
                <a href="#quiz-section" className="hero-btn" onClick={scrollToQuiz}>
                    Mulai Pilih Baca Sekarang
                </a>
            </div>
        </section>
    );
}

export default HeroSection;
