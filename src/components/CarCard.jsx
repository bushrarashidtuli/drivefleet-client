
import { Link } from "react-router-dom";

function CarCard({ car }) {
  return (
    <div className="car-card">
      <div className="car-image">
        <img src={car.image} alt={car.name} />
        <span className="car-type">{car.category}</span>
      </div>

      <div className="car-info">
        <h3>{car.name}</h3>

        <p className="car-description">
          {car.description}
        </p>

        <div className="car-details">
          <span>{car.seats} Seats</span>
          <span>{car.transmission}</span>
          <span>{car.fuelType}</span>
        </div>

        <div className="car-card-bottom">
          <p className="car-price">
            ${car.price}
            <span>/day</span>
          </p>

          <Link
            to={`/car-details/${car._id || car.id}`}
            className="book-btn"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CarCard;
