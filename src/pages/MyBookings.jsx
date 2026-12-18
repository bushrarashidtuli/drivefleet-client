
function MyBookings() {
  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">My Bookings</h1>
        <p className="section-description">
          View and manage your car rental bookings.
        </p>

        <div className="empty-state">
          <h3>No bookings yet</h3>
          <p>
            You haven't booked any cars yet.
            Explore our collection and find your perfect ride!
          </p>
        </div>
      </div>
    </section>
  );
}

export default MyBookings;
