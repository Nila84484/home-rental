import { useEffect, useState } from 'react';
import { apiFetch, API_ORIGIN, isLoggedIn } from '../api.js';

function AddHouse({ mode, houseId }) {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [existingImage, setExistingImage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(mode === 'edit');

  useEffect(() => {
    if (!isLoggedIn()) {
      window.location.hash = '#/login';
      return;
    }
    if (mode === 'edit' && houseId) {
      apiFetch(`/houses/${houseId}`)
        .then((h) => {
          setTitle(h.title);
          setPrice(h.price);
          setLocation(h.location);
          setDescription(h.description || '');
          setExistingImage(h.image || '');
        })
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }
  }, [mode, houseId]);

  async function handleSubmit() {
    setError('');
    if (!title || !price || !location) {
      setError('Title, price and location are required');
      return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('price', price);
    formData.append('location', location);
    formData.append('description', description);
    if (imageFile) formData.append('image', imageFile);

    try {
      if (mode === 'edit') {
        await apiFetch(`/houses/${houseId}`, { method: 'PUT', body: formData });
      } else {
        await apiFetch('/houses', { method: 'POST', body: formData });
      }
      window.location.hash = '#/admin';
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div className="form-page">
      <h2>{mode === 'edit' ? 'Edit House' : 'Add New House'}</h2>
      {error && <div className="error-msg">{error}</div>}

      <label>Title</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. 2BHK House in Negombo"
      />

      <label>Price</label>
      <input
        type="text"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="e.g. 25000"
      />

      <label>Location</label>
      <input
        type="text"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        placeholder="e.g. Negombo"
      />

      <label>Description</label>
      <textarea
        rows="4"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Details about the house"
      />

      {existingImage && (
        <img className="house-img" src={`${API_ORIGIN}/uploads/${existingImage}`} alt="current" />
      )}

      <label>{mode === 'edit' ? 'Replace Image (optional)' : 'House Image'}</label>
      <input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />

      <div className="form-actions">
        <button className="btn btn-primary" onClick={handleSubmit}>
          {mode === 'edit' ? 'Update' : 'Save'}
        </button>
        <a href="#/admin" className="btn btn-secondary">Cancel</a>
      </div>
    </div>
  );
}

export default AddHouse;
