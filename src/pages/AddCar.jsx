
function AddCar() {
  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">Add a New Car</h1>
        <p className="section-description">
          Share your car with customers and start earning.
        </p>

        <form className="auth-form">
          <div className="form-group">
            <label htmlFor="carName">Car Name</label>
            <input
              type="text"
              id="carName"
              placeholder="e.g. Toyota Corolla"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="carImage">Car Image URL</label>
            <input
              type="url"
              id="carImage"
              placeholder="Enter car image URL"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="carType">Car Type</label>
            <select id="carType" required defaultValue="">
              <option value="" disabled>Select car type</option>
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
              min="1"
              placeholder="Enter daily price"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              rows="4"
              placeholder="Describe your car..."
              required
            />
          </div>

          <button type="submit" className="primary-btn">
            Add Car
          </button>
        </form>
      </div>
    </section>
  );
}

export default AddCar;
