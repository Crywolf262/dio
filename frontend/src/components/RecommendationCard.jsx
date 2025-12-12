import React, { useState } from 'react';
import '../styles/RecommendationCard.css';

function RecommendationCard({ comic, explanation }) {
  const [showExplanation, setShowExplanation] = useState(false);

  return (
    <div className="recommendation-card">
      <div className="card-header">
        <h3>{comic.title}</h3>
        <div className="card-meta">
          <span className="badge">{comic.tipe}</span>
          <span className="badge">{comic.status}</span>
        </div>
      </div>

      <div className="card-body">
        <p><strong>Genre:</strong> {comic.genre}</p>
        <p><strong>Rating:</strong> {comic.rating}/10</p>
        <p><strong>Tahun:</strong> {new Date(comic.release_date).getFullYear()}</p>
        <p><strong>Peak View:</strong> {comic.peak_view?.toLocaleString('id-ID') || 'N/A'}</p>
        <p><strong>Score:</strong> {(comic.score || 0).toFixed(2)}</p>
      </div>

      <div className="card-footer">
        <button
          className="btn-explanation"
          onClick={() => setShowExplanation(!showExplanation)}
        >
          {showExplanation ? 'Sembunyikan' : 'Lihat'} Penjelasan
        </button>
      </div>

      {showExplanation && (
        <div className="explanation-box">
          <div
            dangerouslySetInnerHTML={{
              __html: explanation
                .replace(/\*\*/g, '<strong>')
                .replace(/\n/g, '<br>')
            }}
          />
        </div>
      )}
    </div>
  );
}

export default RecommendationCard;
