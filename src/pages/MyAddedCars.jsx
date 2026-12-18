
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyAddedCars() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedCars = JSON.parse(
      localStorage.getItem(`drivefleet-cars-${user.uid}`) || "[]"
    );

    setCars(savedCars);
  }, [user.uid]);

  const saveCars = (updatedCars) => {
    localStorage.setItem(
      `drivefleet-cars-${user.uid}`,
      JSON.stringify(updatedCars)
    );

    setCars(updatedCars);
  };

  const handleDelete = (id) => {
  const car = cars.find((item) => item.id === id);

  const confirmed = window.confirm(
    `Are you sure you want to delete ${car?.carName}?`
  );

  if (!confirmed) return;

  const updatedCars = cars.filter((item) => item.id !== id);

  saveCars(updatedCars);
  setMessage("Car deleted successfully!");

  if (editingCar?.id === id) {
    setEditingCar(null);
  }
};

  const handleEdit = (car) => {
    setEditingCar({ ...car });
    setMessage("");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditingCar((previousCar) => ({
      ...previousCar,
      [name]: value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (Number(editingCar.price) <= 0) {
      setMessage("Please enter a valid rental price.");
      return;
    }

    const updatedCars = cars.map((car) =>
      car.id === editingCar.id
        ? { ...editingCar, price: Number(editingCar.price) }
        : car
    );

    saveCars(updatedCars);
    setEditingCar(null);
    setMessage("Car updated successfully!");
  };

  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">My Added Cars</h1>

        <p className="section-description">
          Manage the cars you have listed on DriveFleet.
        </p>

        {message && (
          <p className="booking-message" role="status">
            {message}
          </p>
        )}

        {editingCar && (
          <div className="edit-car-card">
            <h2>Edit Car Information</h2>

            <form className="auth-form" onSubmit={handleUpdate}>
              <div className="form-group">
                <label htmlFor="editCarName">Car Name</label>
                <input
                  id="editCarName"
                  name="carName"
                  type="text"
                  value={editingCar.carName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="editCarImage">Car Image URL</label>
                <input
                  id="editCarImage"
                  name="carImage"
                  type="url"
                  value={editingCar.carImage}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="editCarType">Car Type</label>
                <select
                  id="editCarType"
                  name="carType"
                  value={editingCar.carType}
                  onChange={handleChange}
                  required
                >
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Luxury">Luxury</option>
                  <option value="Electric">Electric</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="editPrice">Daily Rental Price ($)</label>
                <input
                  id="editPrice"
                  name="price"
                  type="number"
                  min="1"
                  value={editingCar.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="editDescription">Description</label>
                <textarea
                  id="editDescription"
                  name="description"
                  rows="4"
                  value={editingCar.description}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="edit-actions">
                <button type="submit" className="primary-btn">
                  Save Changes
                </button>

                <button
                  type="button"
                  className="cancel-edit-btn"
                  onClick={() => setEditingCar(null)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {cars.length === 0 ? (
          <div className="empty-state">
            <h3>No cars added yet</h3>

            <p>
              You haven't listed any cars. Add your first car
              to get started!
            </p>

            <Link to="/add-car" className="primary-btn">
              Add Your First Car
            </Link>
          </div>
        ) : (
          <div className="my-cars-grid">
            {cars.map((car) => (
              <div className="car-card" key={car.id}>
                <img
                  src={car.carImage}
                  alt={car.carName}
                  className="car-image"
                />

                <div className="car-info">
                  <span className="car-type">{car.carType}</span>

                  <h3>{car.carName}</h3>

                  <p>{car.description}</p>

                  <div className="car-card-bottom">
                    <h4>
                      ${car.price}
                      <span> / day</span>
                    </h4>

                    <div className="car-actions">
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => handleEdit(car)}
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(car.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyAddedCars;
