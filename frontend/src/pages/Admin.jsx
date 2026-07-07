import { useEffect, useState } from 'react';
import { apiFetch, isLoggedIn, logout } from '../api.js';
import HouseCard from '../components/HouseCard.jsx';

function Admin() {
  const [houses, setHouses] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoggedIn()) {
      window.location.hash = '#/login';
      return;
    }
    loadHouses();
  }, []);

  function loadHouses() {
    setLoading(true);
    apiFetch('/houses')
      .then(setHouses)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to delete this house?')) return;
    try {
      await apiFetch(`/houses/${id}`, { method: 'DELETE' });
      loadHouses();
    } catch (err) {
      alert(err.message);
    }
  }

  function handleLogout() {
    logout();
    window.location.hash = '#/login';
  }

  if (!isLoggedIn()) return null;

  return (
    <div className="dashboard-page">
      <div className="navbar">
        <h2>🏠 Home Rental Admin</h2>
        <div className="navbar-actions">
          <a href="#/admin/add" className="btn btn-primary">+ Add House</a>
          <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error-msg">{error}</p>}
      {!loading && houses.length === 0 && (
        <p className="empty-msg">No houses added yet. Click "+ Add House" to get started.</p>
      )}

      <div className="houses-grid">
        {houses.map((h) => (
          <HouseCard key={h.id} house={h} admin={true} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default Admin;
