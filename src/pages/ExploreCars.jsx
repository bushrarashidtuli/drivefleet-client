
import { useState } from "react";
import { Link } from "react-router-dom";

const cars = [
  {
    id: 1,
    name: "Toyota Camry",
    type: "Sedan",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
    description: "Comfortable and reliable for everyday journeys.",
  },
  {
    id: 2,
    name: "BMW 3 Series",
    type: "Luxury",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    description: "Experience premium comfort and performance.",
  },
  {
    id: 3,
    name: "Honda CR-V",
    type: "SUV",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800",
    description: "Spacious and practical for family adventures.",
  },
  {
    id: 4,
    name: "Mercedes-Benz C-Class",
    type: "Luxury",
    price: 125,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800",
    description: "Travel in style with a premium driving experience.",
  },
  {
    id: 5,
    name: "Hyundai Tucson",
    type: "SUV",
    price: 75,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
    description: "A versatile SUV for comfortable road trips.",
  },
  {
    id: 6,
    name: "Tesla Model 3",
    type: "Electric",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800",
    description: "Enjoy a modern all-electric driving experience.",
  },
];

function ExploreCars() {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  const filteredCars = cars.filter((car) => {
    const matchesSearch = car.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      selectedType === "All" || car.type === selectedType;

    return matchesSearch && matchesType;
  });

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
          </select>
        </div>

        <div className="cars-grid">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <div className="car-card" key={car.id}>
                <img
                  src={car.image}
                  alt={car.name}
                  className="car-image"
                />

                <div className="car-info">
                  <span className="car-type">{car.type}</span>

                  <h3>{car.name}</h3>

                  <p>{car.description}</p>

                  <div className="car-card-bottom">
                    <h4>
                      ${car.price}
                      <span> / day</span>
                    </h4>

                    <Link
                      to={`/car-details/${car.id}`}
                      className="primary-btn"
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="section-description">
              No cars found. Try another search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ExploreCars;
