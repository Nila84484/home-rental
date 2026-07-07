import { useEffect, useState } from 'react';
import { apiFetch } from '../api.js';
import HouseCard from '../components/HouseCard.jsx';

function Home() {
  const [houses, setHouses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiFetch('/houses')
      .then(setHouses)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="dashboard-page">
      <div className="navbar">
        <h2>🏠 Home Rental</h2>
        <a href="#/login" className="btn btn-secondary">Admin Login</a>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && houses.length === 0 && (
        <p className="empty-msg">No houses listed yet.</p>
      )}

      <div className="houses-grid">
        {houses.map((h) => (
          <HouseCard key={h.id} house={h} admin={false} />
        ))}
      </div>
    </div>
  );
}

export default Home;
