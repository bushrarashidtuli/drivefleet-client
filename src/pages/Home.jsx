
import { useState } from "react";
import "../App.css";

const cars = [
  {
    id: 1,
    name: "Toyota Camry",
    type: "Sedan",
    transmission: "Automatic",
    seats: 5,
    price: 65,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
  },
  {
    id: 2,
    name: "BMW 3 Series",
    type: "Luxury",
    transmission: "Automatic",
    seats: 5,
    price: 110,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
  },
  {
    id: 3,
    name: "Honda CR-V",
    type: "SUV",
    transmission: "Automatic",
    seats: 5,
    price: 85,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
  },
  {
    id: 4,
    name: "Mercedes-Benz C-Class",
    type: "Luxury",
    transmission: "Automatic",
    seats: 5,
    price: 125,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
  },
  {
    id: 5,
    name: "Hyundai Tucson",
    type: "SUV",
    transmission: "Automatic",
    seats: 5,
    price: 75,
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800",
  },
  {
    id: 6,
    name: "Tesla Model 3",
    type: "Electric",
    transmission: "Automatic",
    seats: 5,
    price: 100,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const filteredCars = cars.filter((car) => {
    const matchesName = car.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      selectedType === "All" || car.type === selectedType;

    return matchesName && matchesType;
  });

  return (
    <>
      {/* NAVBAR */}
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#" className="logo">
            Drive<span>Fleet.</span>
          </a>

          <nav>
            <ul className="nav-links">
              <li><a href="#">Home</a></li>
              <li><a href="#cars">Explore Cars</a></li>
              <li><a href="#features">Why Choose Us</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <div className="nav-actions">
            <a href="#" className="btn btn-outline">Login</a>
            <a href="#" className="btn btn-primary">Get Started</a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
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

        {/* SEARCH */}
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
                <label>Rental Service</label>
                <input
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

        {/* STATS */}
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

        {/* AVAILABLE CARS */}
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
                {filteredCars.length} Cars Found
              </span>
            </div>

            <div className="cars-grid">
              {filteredCars.map((car) => (
                <article className="car-card" key={car.id}>
                  <img
                    src={car.image}
                    alt={car.name}
                    className="car-image"
                  />

                  <div className="car-details">
                    <h3>{car.name}</h3>
                    <p className="car-type">{car.type}</p>

                    <div className="car-meta">
                      <span>👥 {car.seats} Seats</span>
                      <span>⚙ {car.transmission}</span>
                    </div>

                    <div className="car-footer">
                      <p className="car-price">
                        ${car.price}
                        <span> / day</span>
                      </p>

                      <button
                        className="btn btn-primary"
                        onClick={() =>
                          alert("Booking functionality coming soon!")
                        }
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {filteredCars.length === 0 && (
              <p className="section-description">
                No cars found. Try another search.
              </p>
            )}
          </div>
        </section>

        {/* FEATURES */}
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

        {/* CTA */}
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

      {/* FOOTER */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div>
              <h3>DriveFleet.</h3>
              <p>
                Making every journey easier with reliable,
                affordable, and convenient car rental services.
              </p>
            </div>

            <div>
              <h3>Quick Links</h3>
              <div className="footer-links">
                <a href="#">Home</a>
                <a href="#cars">Explore Cars</a>
                <a href="#features">About Us</a>
                <a href="#contact">Contact</a>
              </div>
            </div>

            <div>
              <h3>Contact</h3>
              <div className="footer-links">
                <a href="mailto:hello@drivefleet.com">
                  hello@drivefleet.com
                </a>
                <a href="#contact">Customer Support</a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            © 2026 DriveFleet. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
