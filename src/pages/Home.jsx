
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css";

const API_URL = "http://localhost:5000";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch cars from MongoDB through the backend API
  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search.trim()) {
          params.append("search", search.trim());
        }

        if (selectedType !== "All") {
          params.append("type", selectedType);
        }

        const response = await fetch(
        `${API_URL}/api/cars?${params.toString()}`,
          {
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load cars.");
        }

        setCars(data.cars || []);
      } catch (err) {
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, [search, selectedType]);

  return (
    <main>
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-content">
          <div>
            <span className="hero-badge">
              YOUR JOURNEY, OUR PRIORITY
            </span>

            <h1 className="hero-title">
              Find Your Perfect
              <br />
              Ride, <span>Drive Your</span>
              <br />
              Dreams.
            </h1>

            <p className="hero-text">
              Discover the freedom of the open road with DriveFleet.
              Choose from our wide range of reliable, comfortable,
              and affordable rental cars.
            </p>

            <div className="hero-buttons">
              <a href="#cars" className="btn btn-primary">
                Explore Cars →
              </a>

              <a href="#features" className="btn btn-outline">
                Learn More
              </a>
            </div>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200"
              alt="Luxury sports car"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      {/* SEARCH SECTION */}
      <section className="search-section">
        <div className="container">
          <div className="search-box">
            <div className="search-field">
              <label htmlFor="car-search">Search Car</label>
              <input
                id="car-search"
                type="text"
                placeholder="Enter car name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="search-field">
              <label htmlFor="car-type">Car Type</label>
              <select
                id="car-type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Luxury">Luxury</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            <div className="search-field">
              <label htmlFor="rental-service">Rental Service</label>
              <input
                id="rental-service"
                type="text"
                value="Available cars"
                readOnly
              />
            </div>

            <a href="#cars" className="btn btn-primary">
              Search Cars
            </a>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="section-padding">
        <div className="container stats-grid">
          <div className="stat-card">
            <h3>500+</h3>
            <p>Happy Customers</p>
          </div>

          <div className="stat-card">
            <h3>100+</h3>
            <p>Available Vehicles</p>
          </div>

          <div className="stat-card">
            <h3>50+</h3>
            <p>Rental Locations</p>
          </div>

          <div className="stat-card">
            <h3>4.9/5</h3>
            <p>Customer Rating</p>
          </div>
        </div>
      </section>

      {/* AVAILABLE CARS SECTION */}
      <section className="cars-section section-padding" id="cars">
        <div className="container">
          <div className="section-top">
            <div>
              <h2 className="section-heading">
                Explore Our Available Cars
              </h2>

              <p className="section-description">
                Find the perfect vehicle for your next journey.
              </p>
            </div>

            <span className="btn btn-outline">
              {cars.length} Cars Found
            </span>
          </div>

          {loading && (
            <p className="section-description">
              Loading available cars...
            </p>
          )}

          {error && (
            <p className="auth-error">
              {error}
            </p>
          )}

          {!loading && !error && (
            <>
              <div className="cars-grid">
                {cars.map((car) => (
                  <article className="car-card" key={car._id}>
                    <img
                      src={car.carImage}
                      alt={car.carName}
                      className="car-image"
                    />

                    <div className="car-details">
                      <h3>{car.carName}</h3>
                      <p className="car-type">{car.carType}</p>

                      <div className="car-footer">
                        <p className="car-price">
                          ${car.price}
                          <span> / day</span>
                        </p>

                        <Link
                          to={`/car-details/${car._id}`}
                          className="btn btn-primary"
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {cars.length === 0 && (
                <p className="section-description">
                  No cars found. Try another search or filter.
                </p>
              )}
            </>
          )}
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="section-padding" id="features">
        <div className="container">
          <div style={{ textAlign: "center" }}>
            <h2 className="section-heading">
              Why Choose DriveFleet?
            </h2>

            <p className="section-description">
              We make every journey simple, safe, and comfortable.
            </p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚘</div>
              <h3>Wide Range of Cars</h3>
              <p>
                Choose from economy, luxury, SUV, and electric
                vehicles to suit your journey.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Affordable Pricing</h3>
              <p>
                Enjoy transparent pricing with no hidden fees
                or unexpected charges.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Safe & Reliable</h3>
              <p>
                Travel with confidence in well-maintained and
                reliable rental vehicles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Start Your Journey?</h2>

          <p>
            Your next adventure is just one booking away.
          </p>

          <a href="#cars" className="btn btn-primary">
            Find Your Car →
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
