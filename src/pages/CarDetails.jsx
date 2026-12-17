
import { Link, useParams } from "react-router-dom";

function CarDetails() {
  const { id } = useParams();

  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">Car Details</h1>

        <p className="section-description">
          You are viewing details for car ID: {id}
        </p>

        <p style={{ marginTop: "15px" }}>
          Full car information and booking options will appear here.
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link to="/explore-cars" className="primary-btn">
            Back to Explore Cars
          </Link>
        </div>
      </div>
    </section>
  );
}

export default CarDetails;
