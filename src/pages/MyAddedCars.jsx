
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000";

function MyAddedCars() {
  const [cars, setCars] = useState([]);
  const [editingCar, setEditingCar] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch the logged-in user's cars from MongoDB
  const fetchMyCars = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/cars/my-cars`, {
        credentials: "include",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to load your cars.");
      }

      setCars(data.cars || []);
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyCars();
  }, []);

  // Delete a car from MongoDB
  const handleDelete = async (id) => {
    const car = cars.find((item) => item._id === id);

    const confirmed = window.confirm(
      `Are you sure you want to delete ${car?.carName}?`
    );

    if (!confirmed) return;

    try {
      setMessage("");

      const response = await fetch(`${API_URL}/api/cars/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete car.");
      }

      setCars((previousCars) =>
        previousCars.filter((item) => item._id !== id)
      );

      setMessage("Car deleted successfully!");

      if (editingCar?._id === id) {
        setEditingCar(null);
      }
    } catch (err) {
      setMessage(err.message || "Unable to delete car.");
    }
  };

  // Open the edit form
  const handleEdit = (car) => {
    setEditingCar({ ...car });
    setMessage("");
  };

  // Handle edit form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setEditingCar((previousCar) => ({
      ...previousCar,
      [name]: value,
    }));
  };

  // Update car information in MongoDB
  const handleUpdate = async (e) => {
    e.preventDefault();

    if (Number(editingCar.price) <= 0) {
      setMessage("Please enter a valid rental price.");
      return;
    }

    if (
      !Number.isInteger(Number(editingCar.seats)) ||
      Number(editingCar.seats) < 1 ||
      Number(editingCar.seats) > 20
    ) {
      setMessage("Please enter a valid seat capacity (1–20).");
      return;
    }

    try {
      setMessage("");

      const response = await fetch(
        `${API_URL}/api/cars/${editingCar._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            carName: editingCar.carName,
            carImage: editingCar.carImage,
            carType: editingCar.carType,
            price: Number(editingCar.price),
            seats: Number(editingCar.seats),
            pickupLocation: editingCar.pickupLocation,
            availability: editingCar.availability,
            description: editingCar.description,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update car.");
      }

      setCars((previousCars) =>
        previousCars.map((car) =>
          car._id === editingCar._id ? data.car : car
        )
      );

      setEditingCar(null);
      setMessage("Car updated successfully!");
    } catch (err) {
      setMessage(err.message || "Unable to update car.");
    }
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

        {error && (
          <p className="auth-error" role="alert">
            {error}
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
                  <option value="Hatchback">Hatchback</option>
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
                <label htmlFor="editSeats">Seat Capacity</label>
                <input
                  id="editSeats"
                  name="seats"
                  type="number"
                  min="1"
                  max="20"
                  step="1"
                  value={editingCar.seats ?? ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="editPickupLocation">Pickup Location</label>
                <input
                  id="editPickupLocation"
                  name="pickupLocation"
                  type="text"
                  value={editingCar.pickupLocation ?? ""}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="editAvailability">Availability Status</label>
                <select
                  id="editAvailability"
                  name="availability"
                  value={editingCar.availability ?? "Available"}
                  onChange={handleChange}
                  required
                >
                  <option value="Available">Available</option>
                  <option value="Unavailable">Unavailable</option>
                </select>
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

        {loading ? (
          <p className="section-description">Loading your cars...</p>
        ) : !error && cars.length === 0 ? (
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
          !error && (
            <div className="my-cars-grid">
              {cars.map((car) => (
                <div className="car-card" key={car._id}>
                  <img
                    src={car.carImage}
                    alt={car.carName}
                    className="car-image"
                  />

                  <div className="car-info">
                    <span className="car-type">{car.carType}</span>

                    <h3>{car.carName}</h3>

                    <p>{car.description}</p>

                    <p>Seats: {car.seats ?? "Not specified"}</p>
                    <p>Pickup: {car.pickupLocation || "Not specified"}</p>
                    <p>Availability: {car.availability || "Available"}</p>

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
                          onClick={() => handleDelete(car._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
}

export default MyAddedCars;
