
import { Link } from "react-router-dom";

function ExploreCars() {
  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">Explore Our Cars</h1>

        <p className="section-description">
          Discover our collection of comfortable, reliable,
          and affordable rental cars.
        </p>

        <div style={{ marginTop: "30px" }}>
          <Link to="/" className="primary-btn">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}

export default ExploreCars;
