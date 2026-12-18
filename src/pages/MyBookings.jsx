
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const totalBookings = bookings.length;

const confirmedBookings = bookings.filter(
  (booking) => booking.status !== "Cancelled"
).length;

const cancelledBookings = bookings.filter(
  (booking) => booking.status === "Cancelled"
).length;

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem(`drivefleet-bookings-${user.uid}`) || "[]"
    );

    setBookings(savedBookings);
  }, [user.uid]);

  const handleCancel = (id) => {
    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status: "Cancelled" }
        : booking
    );

    localStorage.setItem(
      `drivefleet-bookings-${user.uid}`,
      JSON.stringify(updatedBookings)
    );

    setBookings(updatedBookings);
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    );
  };

  const formatBookingDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">My Bookings</h1>

        <p className="section-description">
          View and manage your car rental bookings.
        </p>

        <div className="booking-summary">
  <div className="booking-summary-card">
    <h3>Total Bookings</h3>
    <p>{totalBookings}</p>
  </div>

  <div className="booking-summary-card">
    <h3>Confirmed Bookings</h3>
    <p>{confirmedBookings}</p>
  </div>

  <div className="booking-summary-card">
    <h3>Cancelled Bookings</h3>
    <p>{cancelledBookings}</p>
  </div>
</div>

        {bookings.length === 0 ? (
          <div className="empty-state">
            <h3>No bookings yet</h3>
            <p>
              You haven't booked any cars yet.
              Explore our collection and find your perfect ride!
            </p>

            <Link to="/explore-cars" className="primary-btn">
              Explore Cars
            </Link>
          </div>
        ) : (
          <div className="my-cars-grid">
            {bookings.map((booking) => (
              <div className="car-card" key={booking.id}>
                <img
                  src={booking.carImage}
                  alt={booking.carName}
                />

                <div className="car-card-content">
                  <span className="car-type">
                    {booking.carType}
                  </span>

                  <h3>{booking.carName}</h3>

                  <div className="booking-status-row">
                    <span className="booking-status-label">
                      Booking Status
                    </span>

                    <span
                      className={`booking-status ${
                        booking.status === "Cancelled"
                          ? "status-cancelled"
                          : "status-confirmed"
                      }`}
                    >
                      {booking.status || "Confirmed"}
                    </span>
                  </div>

                  <p>
                    <strong>Booking Date:</strong>{" "}
                    {formatBookingDate(booking.bookingDate)}
                  </p>

                  <p>
                    <strong>Pickup:</strong>{" "}
                    {formatDate(booking.pickupDate)}
                  </p>

                  <p>
                    <strong>Return:</strong>{" "}
                    {formatDate(booking.returnDate)}
                  </p>

                  <p>
                    <strong>Driver:</strong>{" "}
                    {booking.driverNeeded === "yes"
                      ? "Required"
                      : "Not required"}
                  </p>

                  {booking.specialNote && (
                    <p>
                      <strong>Special Note:</strong>{" "}
                      {booking.specialNote}
                    </p>
                  )}

                  <div className="booking-cost-details">
                    <p>
                      Daily Rate: <strong>${booking.price}</strong>
                    </p>

                    <p>
                      Rental Duration:{" "}
                      <strong>
                        {booking.rentalDays
                          ? `${booking.rentalDays} days`
                          : "Not available"}
                      </strong>
                    </p>

                    <h3>
                      Total: $
                      {booking.totalPrice ??
                        booking.price * (booking.rentalDays || 1)}
                    </h3>
                  </div>

                  <div className="car-card-bottom">
                    {booking.status !== "Cancelled" && (
                      <button
                        className="delete-btn"
                        onClick={() => handleCancel(booking.id)}
                      >
                        Cancel Booking
                      </button>
                    )}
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

export default MyBookings;
