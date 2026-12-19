
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const API_URL = "http://localhost:5000";

function CarDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [driverNeeded, setDriverNeeded] = useState("no");
  const [specialNote, setSpecialNote] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch selected car from MongoDB
  useEffect(() => {
    const fetchCar = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/api/cars/${id}`, {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load car details.");
        }

        setCar(data.car);
      } catch (err) {
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [id]);

  const isAvailable = car?.availability === "Available";

  const rentalDays =
    pickupDate &&
    returnDate &&
    new Date(returnDate) > new Date(pickupDate)
      ? Math.round(
          (new Date(`${returnDate}T00:00:00`) -
            new Date(`${pickupDate}T00:00:00`)) /
            (1000 * 60 * 60 * 24)
        )
      : 0;

  const totalPrice = rentalDays * (car?.price || 0);

  // Submit booking to MongoDB
  const handleBooking = async (e) => {
    e.preventDefault();

    if (!user) {
      setMessage("Please log in before booking a car.");
      return;
    }

    if (!isAvailable) {
      setMessage("Sorry, this car is currently unavailable.");
      return;
    }

    if (!pickupDate || !returnDate) {
      setMessage("Please select both pickup and return dates.");
      return;
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      setMessage("Return date must be after pickup date.");
      return;
    }

    try {
      setIsSubmitting(true);
      setMessage("");

      const response = await fetch(`${API_URL}/api/bookings`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          carId: car._id,
          pickupDate,
          returnDate,
          driverNeeded,
          specialNote,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit booking.");
      }

      setMessage(
        `Your booking request for ${car.carName} has been submitted successfully!`
      );

      setPickupDate("");
      setReturnDate("");
      setDriverNeeded("no");
      setSpecialNote("");
    } catch (err) {
      setMessage(err.message || "Unable to connect to the server.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <section className="section-padding">
        <div className="container">
          <p className="section-description">Loading car details...</p>
        </div>
      </section>
    );
  }

  if (error || !car) {
    return (
      <section className="section-padding">
        <div className="container">
          <h1 className="section-heading">Car Not Found</h1>
          <p className="section-description">
            {error || "Sorry, the car you are looking for does not exist."}
          </p>
          <Link to="/explore-cars" className="primary-btn">
            Explore Cars
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding">
      <div className="container">
        <Link to="/explore-cars" className="back-link">
          ← Back to Explore Cars
        </Link>

        <div className="details-layout">
          <div className="details-content">
            <img
              src={car.carImage}
              alt={car.carName}
              className="details-image"
            />

            <span className="car-type">{car.carType}</span>

            <h1 className="details-title">{car.carName}</h1>

            <p className="details-description">{car.description}</p>

            <h3 className="details-subtitle">Car Information</h3>

            <div className="details-features">
              <div className="feature-item">
                ✓ Vehicle Type: {car.carType}
              </div>

              <div className="feature-item">
                ✓ Rental Price: ${car.price} per day
              </div>

              <div className="feature-item">
                ✓ Seat Capacity: {car.seats ?? "Not specified"}
              </div>

              <div className="feature-item">
                ✓ Pickup Location: {car.pickupLocation || "Not specified"}
              </div>
            </div>

            <div className="details-availability">
              <span>Availability Status:</span>

              <span
                className={
                  isAvailable
                    ? "car-availability available"
                    : "car-availability unavailable"
                }
              >
                {car.availability || "Availability not specified"}
              </span>
            </div>
          </div>

          <div className="booking-card">
            <h2>Book This Car</h2>

            <div className="booking-price">
              ${car.price}
              <span> / day</span>
            </div>

            {!isAvailable ? (
              <div>
                <p className="unavailable-message">
                  Sorry, this car is currently unavailable for booking.
                </p>

                <button
                  type="button"
                  className="primary-btn booking-submit"
                  disabled
                >
                  Currently Unavailable
                </button>
              </div>
            ) : (
              <form onSubmit={handleBooking}>
                <label htmlFor="pickupDate">Pickup Date</label>
                <input
                  id="pickupDate"
                  type="date"
                  min={new Date().toISOString().split("T")[0]}
                  value={pickupDate}
                  onChange={(e) => {
                    setPickupDate(e.target.value);
                    setMessage("");
                  }}
                  required
                />

                <label htmlFor="returnDate">Return Date</label>
                <input
                  id="returnDate"
                  type="date"
                  min={pickupDate || new Date().toISOString().split("T")[0]}
                  value={returnDate}
                  onChange={(e) => {
                    setReturnDate(e.target.value);
                    setMessage("");
                  }}
                  required
                />

                {rentalDays > 0 && (
                  <div className="rental-summary">
                    <p>
                      Rental Duration: <strong>{rentalDays} days</strong>
                    </p>
                    <p>
                      Daily Rate: <strong>${car.price}</strong>
                    </p>
                    <h3>Total Rental Cost: ${totalPrice}</h3>
                  </div>
                )}

                <label htmlFor="driverNeeded">Driver Needed?</label>
                <select
                  id="driverNeeded"
                  value={driverNeeded}
                  onChange={(e) => setDriverNeeded(e.target.value)}
                >
                  <option value="no">No, I'll drive</option>
                  <option value="yes">Yes, I need a driver</option>
                </select>

                <label htmlFor="specialNote">Special Note</label>
                <textarea
                  id="specialNote"
                  rows="4"
                  placeholder="Any special requirements?"
                  value={specialNote}
                  onChange={(e) => setSpecialNote(e.target.value)}
                />

                <button
                  type="submit"
                  className="primary-btn booking-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Submitting Booking..." : "Confirm Booking"}
                </button>

                {message && (
                  <p className="booking-message" role="status">
                    {message}
                  </p>
                )}

                {!user && (
                  <p className="section-description">
                    <Link to="/login">Log in</Link> to book this car.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarDetails;
