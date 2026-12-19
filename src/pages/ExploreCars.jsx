
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000";

function ExploreCars() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch cars from MongoDB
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
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">Explore Our Cars</h1>

        <p className="section-description">
          Discover our collection of comfortable, reliable,
          and affordable rental cars.
        </p>

        <div className="explore-filters">
          <input
            type="text"
            placeholder="Search by car name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All">All Car Types</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Luxury">Luxury</option>
            <option value="Electric">Electric</option>
            <option value="Hatchback">Hatchback</option>
          </select>
        </div>

        {loading && (
          <p className="section-description">
            Loading available cars...
          </p>
        )}

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="cars-grid">
            {cars.length > 0 ? (
              cars.map((car) => {
                const isAvailable = car.availability === "Available";

                return (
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

                      <div className="car-details-meta">
                        <span>Seats: {car.seats ?? "Not specified"}</span>
                        <span>
                          Pickup: {car.pickupLocation || "Not specified"}
                        </span>
                      </div>

                      <p className={isAvailable ? "car-availability available" : "car-availability unavailable"}>
                        {car.availability || "Availability not specified"}
                      </p>

                      <div className="car-card-bottom">
                        <h4>
                          ${car.price}
                          <span> / day</span>
                        </h4>

                        {isAvailable ? (
                          <Link
                            to={`/car-details/${car._id}`}
                            className="primary-btn"
                          >
                            Book Now
                          </Link>
                        ) : (
                          <button
                            type="button"
                            className="primary-btn"
                            disabled
                          >
                            Unavailable
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="section-description">
                No cars found. Try another search.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default ExploreCars;
