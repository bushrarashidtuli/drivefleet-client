
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="section-padding">
      <div className="container" style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "100px", color: "#2563eb" }}>
          404
        </h1>

        <h2 className="section-heading">
          Page Not Found
        </h2>

        <p className="section-description">
          Sorry! The page you're looking for doesn't exist.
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

export default NotFound;
