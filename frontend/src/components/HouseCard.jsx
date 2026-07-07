import { API_ORIGIN } from '../api.js';

function HouseCard({ house, admin, onDelete }) {
  return (
    <div className="house-card">
      {house.image && (
        <img
          className="house-img"
          src={`${API_ORIGIN}/uploads/${house.image}`}
          alt={house.title}
        />
      )}
      <h3>{house.title}</h3>
      <p><strong>Price:</strong> {house.price}</p>
      <p><strong>Location:</strong> {house.location}</p>
      <p className="desc">{house.description}</p>

      {admin && (
        <div className="card-actions">
          <a href={`#/admin/edit/${house.id}`} className="btn btn-edit">Edit</a>
          <button className="btn btn-delete" onClick={() => onDelete(house.id)}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default HouseCard;
