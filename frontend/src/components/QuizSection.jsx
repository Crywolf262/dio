import React, { useState, useEffect } from 'react';
import axios from 'axios';

function QuizSection({ user }) {
    const totalQuestions = 5;
    const [currentQuestion, setCurrentQuestion] = useState(1);
    const [genre, setGenre] = useState('');
    const [tipe, setTipe] = useState('manga');
    const [status, setStatus] = useState('ongoing');
    const [rating, setRating] = useState(7.0);
    const [year, setYear] = useState(2010);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [recommendations, setRecommendations] = useState([]);

    useEffect(() => {
        updateProgress(currentQuestion);
    }, [currentQuestion]);

    const updateProgress = (question) => {
        const progress = (question / totalQuestions) * 100;
        const progressBar = document.getElementById('progress');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
    };

    const nextQuestion = () => {
        // Validation for question 1 (genre)
        if (currentQuestion === 1) {
            if (!genre.trim()) {
                setError('Harap masukkan genre favorit kamu');
                return;
            }
            setError('');
        }

        if (currentQuestion < totalQuestions) {
            setCurrentQuestion(currentQuestion + 1);
        }
    };

    const prevQuestion = () => {
        if (currentQuestion > 1) {
            setCurrentQuestion(currentQuestion - 1);
        }
    };

    const generateStarRating = (rating) => {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

        let stars = [];
        for (let i = 0; i < fullStars; i++) {
            stars.push(<i key={`full-${i}`} className="fas fa-star"></i>);
        }
        if (halfStar) {
            stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
        }
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<i key={`empty-${i}`} className="far fa-star"></i>);
        }
        return stars;
    };

    const submitQuiz = async () => {
        if (!genre.trim()) {
            alert('Harap masukkan genre favorit kamu!');
            return;
        }

        setLoading(true);
        setShowResults(false);

        try {
            console.log('Sending request with:', { genre, tipe, status, min_rating: rating, min_year: year });

            const response = await axios.post('http://localhost:3000/api/recommend', {
                userId: user?.id,
                genre,
                tipe,
                status,
                min_rating: rating,
                min_year: year
            });

            console.log('Full API response:', response);
            console.log('Response data:', response.data);
            console.log('Recommendations:', response.data.recommendations);
            console.log('Recommendations length:', response.data.recommendations?.length);

            setRecommendations(response.data.recommendations || []);
            setShowResults(true);
        } catch (err) {
            console.error('Error:', err);
            console.error('Error response:', err.response);
            setRecommendations([]);
            setShowResults(true);
        } finally {
            setLoading(false);
        }
    };

    const restartQuiz = () => {
        setGenre('');
        setTipe('manga');
        setStatus('ongoing');
        setRating(7.0);
        setYear(2010);
        setCurrentQuestion(1);
        setShowResults(false);
        setRecommendations([]);
        setError('');
    };

    return (
        <section className="quiz-section" id="quiz-section">
            <div className="container">
                <div className="quiz-container">
                    <h2 className="section-title">Comic Quiz</h2>
                    <p style={{ textAlign: 'center', marginBottom: '30px', color: '#c5781b' }}>
                        Yuk jawab pertanyaan berikut, nanti bakal kita rekomendasikan komik sesuai selera kamu!
                    </p>

                    {/* Progress Bar */}
                    <div className="progress-bar">
                        <div className="progress" id="progress"></div>
                    </div>

                    {/* Question 1 */}
                    <div className={`question ${currentQuestion === 1 ? 'active' : ''}`}>
                        <h3>1. Genre favorit kamu apa?</h3>
                        <input
                            type="text"
                            value={genre}
                            onChange={(e) => setGenre(e.target.value)}
                            placeholder="Misalnya: Action, Romance, Fantasy..."
                            className="quiz-input"
                        />
                        {error && <div className="error-message">{error}</div>}
                        <div className="quiz-buttons">
                            <button onClick={nextQuestion} className="btn btn-primary">Lanjut</button>
                        </div>
                    </div>

                    {/* Question 2 */}
                    <div className={`question ${currentQuestion === 2 ? 'active' : ''}`}>
                        <h3>2. Tipe komik yang kamu suka?</h3>
                        <select value={tipe} onChange={(e) => setTipe(e.target.value)} className="quiz-select">
                            <option value="manga">Manga</option>
                            <option value="manhwa">Manhwa</option>
                            <option value="manhua">Manhua</option>
                        </select>
                        <div className="quiz-buttons">
                            <button onClick={prevQuestion} className="btn btn-outline">Kembali</button>
                            <button onClick={nextQuestion} className="btn btn-primary">Lanjut</button>
                        </div>
                    </div>

                    {/* Question 3 */}
                    <div className={`question ${currentQuestion === 3 ? 'active' : ''}`}>
                        <h3>3. Kamu suka yang statusnya?</h3>
                        <select value={status} onChange={(e) => setStatus(e.target.value)} className="quiz-select">
                            <option value="ongoing">Masih Berlanjut</option>
                            <option value="completed">Sudah Selesai</option>
                            <option value="hiatus">Hiatus</option>
                        </select>
                        <div className="quiz-buttons">
                            <button onClick={prevQuestion} className="btn btn-outline">Kembali</button>
                            <button onClick={nextQuestion} className="btn btn-primary">Lanjut</button>
                        </div>
                    </div>

                    {/* Question 4 */}
                    <div className={`question ${currentQuestion === 4 ? 'active' : ''}`}>
                        <h3>4. Rating minimal berapa yang kamu terima?</h3>
                        <div className="slider-container">
                            <input
                                type="range"
                                value={rating}
                                onChange={(e) => setRating(parseFloat(e.target.value))}
                                min="0"
                                max="10"
                                step="0.5"
                                className="quiz-slider"
                            />
                            <span id="rating-value">{rating}</span>
                        </div>
                        <small style={{ textAlign: 'center', display: 'block', marginTop: '10px', color: '#666' }}>
                            Rating komik biasanya antara 7-9
                        </small>
                        <div className="quiz-buttons">
                            <button onClick={prevQuestion} className="btn btn-outline">Kembali</button>
                            <button onClick={nextQuestion} className="btn btn-primary">Lanjut</button>
                        </div>
                    </div>

                    {/* Question 5 */}
                    <div className={`question ${currentQuestion === 5 ? 'active' : ''}`}>
                        <h3>5. Tahun rilis minimal?</h3>
                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(parseInt(e.target.value))}
                            min="1990"
                            max="2024"
                            className="quiz-input"
                        />
                        <small style={{ textAlign: 'center', display: 'block', marginTop: '10px', color: '#666' }}>
                            Rentang tahun: 1990-2024
                        </small>
                        <div className="quiz-buttons">
                            <button onClick={prevQuestion} className="btn btn-outline">Kembali</button>
                            <button onClick={submitQuiz} className="btn btn-primary">Lihat Rekomendasi</button>
                        </div>
                    </div>

                    {/* Loading State */}
                    <div className={`loading-state ${loading ? 'active' : ''}`}>
                        <h3>Mencari rekomendasi...</h3>
                        <div className="spinner"></div>
                    </div>

                    {/* Results Section */}
                    <div className={`results-section ${showResults ? 'active' : ''}`}>
                        <div className="result-header">
                            <h2>Berdasarkan Rekomendasi kami berikut adalah Hasil dari pilihan yang kamu pilih !!!</h2>
                        </div>

                        <div className="result-grid">
                            {recommendations.length === 0 ? (
                                <div className="no-results">
                                    <h3>Maaf, tidak ada komik yang cocok dengan kriteria exact kamu 😢</h3>
                                    <p>Coba kurangi sedikit requirement rating atau tahunnya!</p>
                                    <p>Rating komik biasanya antara 7-9, dan tahun kebanyakan sebelum 2024</p>
                                </div>
                            ) : (
                                recommendations.map((comic, index) => (
                                    <div key={index} className="result-card">
                                        <div className="result-info">
                                            <h3>{comic.title || 'Judul tidak tersedia'}</h3>
                                            <p>{comic.genre || 'Genre tidak diketahui'}</p>
                                            <div className="result-meta">
                                                <span>Tipe: {comic.tipe || 'Tidak diketahui'}</span>
                                                <span>Status: {comic.status || 'Tidak diketahui'}</span>
                                                <span>Tahun: {comic.release_date ? new Date(comic.release_date).getFullYear() : 'Tidak diketahui'}</span>
                                            </div>
                                            <div className="result-rating">
                                                {generateStarRating(comic.rating || 0)}
                                                <span>{comic.rating || 'N/A'}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="quiz-buttons" style={{ justifyContent: 'center', marginTop: '30px' }}>
                            <button onClick={restartQuiz} className="btn btn-primary">Ulangi Quiz</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default QuizSection;
