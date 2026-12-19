
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "http://localhost:5000";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [cancellingId, setCancellingId] = useState(null);

  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status !== "Cancelled"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  // Fetch bookings from MongoDB
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/bookings/my-bookings`,
          {
            credentials: "include",
            cache: "no-store",
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load bookings.");
        }

        setBookings(data.bookings || []);
      } catch (err) {
        setError(err.message || "Unable to connect to the server.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  // Cancel booking through backend
  const handleCancel = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      setCancellingId(id);
      setMessage("");
      setError("");

      const response = await fetch(
        `${API_URL}/api/bookings/${id}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to cancel booking.");
      }

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking._id === id
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );

      setMessage("Booking cancelled successfully.");
    } catch (err) {
      setError(err.message || "Unable to cancel booking.");
    } finally {
      setCancellingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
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

        {loading && (
          <p className="section-description">Loading your bookings...</p>
        )}

        {error && (
          <p className="auth-error" role="alert">
            {error}
          </p>
        )}

        {message && (
          <p className="booking-message" role="status">
            {message}
          </p>
        )}

        {!loading && !error && bookings.length === 0 && (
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
        )}

        {!loading && bookings.length > 0 && (
          <div className="my-cars-grid">
            {bookings.map((booking) => (
              <div className="car-card" key={booking._id}>
                <img
                  src={booking.carImage}
                  alt={booking.carName}
                />

                <div className="car-card-content">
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
                    {formatBookingDate(booking.createdAt)}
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
                      <strong>{booking.rentalDays} days</strong>
                    </p>

                    <h3>Total: ${booking.totalPrice}</h3>
                  </div>

                  <div className="car-card-bottom">
                    {booking.status !== "Cancelled" && (
                      <button
                        className="delete-btn"
                        onClick={() => handleCancel(booking._id)}
                        disabled={cancellingId === booking._id}
                      >
                        {cancellingId === booking._id
                          ? "Cancelling..."
                          : "Cancel Booking"}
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
