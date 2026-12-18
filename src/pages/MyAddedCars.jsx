
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyAddedCars() {
  const { user } = useAuth();
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const savedCars = JSON.parse(
      localStorage.getItem(`drivefleet-cars-${user.uid}`) || "[]"
    );

    setCars(savedCars);
  }, [user.uid]);

  const handleDelete = (id) => {
    const updatedCars = cars.filter((car) => car.id !== id);

    localStorage.setItem(
      `drivefleet-cars-${user.uid}`,
      JSON.stringify(updatedCars)
    );

    setCars(updatedCars);
  };

  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">My Added Cars</h1>

        <p className="section-description">
          Manage the cars you have listed on DriveFleet.
        </p>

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
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyAddedCars;
