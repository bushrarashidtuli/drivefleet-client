
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

const API_URL = "http://localhost:5000";

const initialFormData = {
  carName: "",
  carImage: "",
  carType: "",
  price: "",
  seats: "",
  pickupLocation: "",
  availability: "Available",
  description: "",
};

function AddCar() {
  const { user } = useAuth();

  const [formData, setFormData] = useState(initialFormData);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (Number(formData.price) <= 0) {
      setMessage("Please enter a valid rental price.");
      return;
    }

    if (
      !Number.isInteger(Number(formData.seats)) ||
      Number(formData.seats) < 1 ||
      Number(formData.seats) > 20
    ) {
      setMessage("Please enter a valid seat capacity (1–20).");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await fetch(`${API_URL}/api/cars`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          seats: Number(formData.seats),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add car.");
      }

      setMessage(
        `${data.car?.carName || formData.carName} has been added successfully!`
      );

      setFormData({ ...initialFormData });
    } catch (error) {
      setMessage(error.message || "Unable to connect to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">Add a New Car</h1>

        <p className="section-description">
          Share your car with customers and start earning.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="carName">Car Name</label>
            <input
              type="text"
              id="carName"
              name="carName"
              placeholder="e.g. Toyota Corolla"
              value={formData.carName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="carImage">Car Image URL</label>
            <input
              type="url"
              id="carImage"
              name="carImage"
              placeholder="Enter car image URL"
              value={formData.carImage}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="carType">Car Type</label>
            <select
              id="carType"
              name="carType"
              value={formData.carType}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select car type
              </option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Luxury">Luxury</option>
              <option value="Electric">Electric</option>
              <option value="Hatchback">Hatchback</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="price">Daily Rental Price ($)</label>
            <input
              type="number"
              id="price"
              name="price"
              min="1"
              placeholder="Enter daily price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="seats">Seat Capacity</label>
            <input
              type="number"
              id="seats"
              name="seats"
              min="1"
              max="20"
              step="1"
              placeholder="e.g. 5"
              value={formData.seats}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="pickupLocation">Pickup Location</label>
            <input
              type="text"
              id="pickupLocation"
              name="pickupLocation"
              placeholder="e.g. Dhaka"
              value={formData.pickupLocation}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="availability">Availability Status</label>
            <select
              id="availability"
              name="availability"
              value={formData.availability}
              onChange={handleChange}
              required
            >
              <option value="Available">Available</option>
              <option value="Unavailable">Unavailable</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              rows="4"
              placeholder="Describe your car..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="primary-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Adding Car..." : "Add Car"}
          </button>

          {message && (
            <p className="booking-message" role="status">
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default AddCar;
