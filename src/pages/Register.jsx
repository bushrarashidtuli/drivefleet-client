
import { Link } from "react-router-dom";

function Register() {
  return (
    <section className="section-padding">
      <div className="container">
        <h1 className="section-heading">Create Your Account</h1>

        <p className="section-description">
          Join DriveFleet and find your perfect ride.
        </p>

        <form className="auth-form">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Create a password"
              required
            />
          </div>

          <button type="submit" className="primary-btn">
            Create Account
          </button>
        </form>

        <p style={{ marginTop: "20px" }}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
