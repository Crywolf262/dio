import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/History.css';

function History({ user }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHistory();
  }, [user]);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(`/api/history/${user.id}`);
      setHistory(response.data);
    } catch (err) {
      setError('Gagal memuat history');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="history-container"><p>Loading...</p></div>;

  return (
    <div className="history-container">
      <h2>Riwayat Pencarian</h2>
      {error && <div className="error-message">{error}</div>}
      {history.length === 0 ? (
        <p className="no-history">Belum ada riwayat pencarian</p>
      ) : (
        <div className="history-list">
          {history.map((item) => (
            <div key={item.id} className="history-item">
              <div className="history-header">
                <h3>Pencarian pada {new Date(item.created_at).toLocaleString('id-ID')}</h3>
              </div>
              <div className="history-params">
                <p><strong>Genre:</strong> {item.search_params.genres.join(', ') || '-'}</p>
                <p><strong>Tipe:</strong> {item.search_params.types.join(', ') || '-'}</p>
                <p><strong>Status:</strong> {item.search_params.statuses.join(', ') || '-'}</p>
                <p><strong>Rating Min:</strong> {item.search_params.min_rating || '-'}</p>
                <p><strong>Tahun Min:</strong> {item.search_params.min_year || '-'}</p>
              </div>
              <div className="history-results">
                <h4>Hasil:</h4>
                <ul>
                  {item.results.map((result, idx) => (
                    <li key={idx}>{result}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default History;
