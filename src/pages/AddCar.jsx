
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function AddCar() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    carName: "",
    carImage: "",
    carType: "",
    price: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(formData.price) <= 0) {
      setMessage("Please enter a valid rental price.");
      return;
    }

    const savedCars = JSON.parse(
  localStorage.getItem(`drivefleet-cars-${user.uid}`) || "[]"
);

const newCar = {
  ...formData,
  id: Date.now(),
  price: Number(formData.price),
};

localStorage.setItem(
  `drivefleet-cars-${user.uid}`,
  JSON.stringify([...savedCars, newCar])
);

setMessage(`${formData.carName} has been submitted successfully!`);

    setFormData({
      carName: "",
      carImage: "",
      carType: "",
      price: "",
      description: "",
    });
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

          <button type="submit" className="primary-btn">
            Add Car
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
