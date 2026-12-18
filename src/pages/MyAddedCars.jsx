
function MyAddedCars() {
  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">My Added Cars</h1>
        <p className="section-description">
          Manage the cars you have listed on DriveFleet.
        </p>

        <div className="empty-state">
          <h3>No cars added yet</h3>
          <p>
            You haven't listed any cars. Add your first car
            to get started!
          </p>
        </div>
      </div>
    </section>
  );
}

export default MyAddedCars;
