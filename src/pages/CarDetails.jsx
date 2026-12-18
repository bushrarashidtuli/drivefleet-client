
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const cars = [
  {
    id: 1,
    name: "Toyota Camry",
    type: "Sedan",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200",
    description:
      "Enjoy a comfortable and reliable driving experience with the Toyota Camry. Perfect for city travel, business trips, and family journeys.",
    features: ["Automatic Transmission", "5 Seats", "Air Conditioning", "Fuel Efficient"],
  },
  {
    id: 2,
    name: "BMW 3 Series",
    type: "Luxury",
    price: 110,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200",
    description:
      "Experience premium comfort, elegant design, and powerful performance with the BMW 3 Series.",
    features: ["Automatic Transmission", "5 Seats", "Premium Interior", "Luxury Experience"],
  },
  {
    id: 3,
    name: "Honda CR-V",
    type: "SUV",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200",
    description:
      "The Honda CR-V offers spacious seating and excellent comfort for family adventures and long journeys.",
    features: ["Automatic Transmission", "5 Seats", "Large Luggage Space", "Family Friendly"],
  },
  {
    id: 4,
    name: "Mercedes-Benz C-Class",
    type: "Luxury",
    price: 125,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200",
    description:
      "Travel in style with the Mercedes-Benz C-Class, combining sophisticated design and premium comfort.",
    features: ["Automatic Transmission", "5 Seats", "Premium Interior", "Advanced Safety"],
  },
  {
    id: 5,
    name: "Hyundai Tucson",
    type: "SUV",
    price: 75,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200",
    description:
      "A versatile and modern SUV offering comfort, space, and reliability for every journey.",
    features: ["Automatic Transmission", "5 Seats", "Air Conditioning", "Spacious Interior"],
  },
  {
    id: 6,
    name: "Tesla Model 3",
    type: "Electric",
    price: 100,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200",
    description:
      "Discover the future of driving with the Tesla Model 3, featuring an all-electric powertrain and modern technology.",
    features: ["Electric Vehicle", "5 Seats", "Touchscreen Display", "Advanced Technology"],
  },
];

function CarDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const car = cars.find((item) => item.id === Number(id));

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [driverNeeded, setDriverNeeded] = useState("no");
  const [specialNote, setSpecialNote] = useState("");
  const [message, setMessage] = useState("");

  const handleBooking = (e) => {
    e.preventDefault();

    if (!pickupDate || !returnDate) {
      setMessage("Please select both pickup and return dates.");
      return;
    }

    if (new Date(returnDate) <= new Date(pickupDate)) {
      setMessage("Return date must be after pickup date.");
      return;
    }

    const storageKey = `drivefleet-bookings-${user.uid}`;

    const savedBookings = JSON.parse(
      localStorage.getItem(storageKey) || "[]"
    );

    const newBooking = {
      id: Date.now(),
      carId: car.id,
      carName: car.name,
      carType: car.type,
      carImage: car.image,
      price: car.price,
      pickupDate,
      returnDate,
      driverNeeded,
      specialNote,
      status: "Confirmed",
      bookingDate: new Date().toISOString(),
    };

    localStorage.setItem(
      storageKey,
      JSON.stringify([...savedBookings, newBooking])
    );

    setMessage(
      `Your booking request for ${car.name} has been submitted successfully!`
    );

    setPickupDate("");
    setReturnDate("");
    setDriverNeeded("no");
    setSpecialNote("");
  };

  if (!car) {
    return (
      <section className="section-padding">
        <div className="container">
          <h1 className="section-heading">Car Not Found</h1>
          <p className="section-description">
            Sorry, the car you are looking for does not exist.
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
              src={car.image}
              alt={car.name}
              className="details-image"
            />

            <span className="car-type">{car.type}</span>

            <h1 className="details-title">{car.name}</h1>

            <p className="details-description">{car.description}</p>

            <h3 className="details-subtitle">Car Features</h3>

            <div className="details-features">
              {car.features.map((feature) => (
                <div className="feature-item" key={feature}>
                  ✓ {feature}
                </div>
              ))}
            </div>
          </div>

          <div className="booking-card">
            <h2>Book This Car</h2>

            <div className="booking-price">
              ${car.price}
              <span> / day</span>
            </div>

            <form onSubmit={handleBooking}>
              <label htmlFor="pickupDate">Pickup Date</label>
              <input
                id="pickupDate"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                required
              />

              <label htmlFor="returnDate">Return Date</label>
              <input
                id="returnDate"
                type="date"
                min={pickupDate || new Date().toISOString().split("T")[0]}
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                required
              />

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

              <button type="submit" className="primary-btn booking-submit">
                Confirm Booking
              </button>

              {message && (
                <p className="booking-message" role="status">
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarDetails;
