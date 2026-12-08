
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-tag">WELCOME TO OUR WEBSITE</span>

          <h1>
            Discover Something
            <span> Amazing</span>
          </h1>

          <p>
            Explore our collection, discover new experiences,
            and find everything you are looking for in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/card" className="home-btn primary-btn">
              Explore Cards
            </Link>

            <Link to="/login" className="home-btn secondary-btn">
              Get Started
            </Link>
          </div>
        </div>
      </section>

      <section className="home-features">
        <h2>Why Choose Us?</h2>

        <div className="feature-grid">
          <div className="feature-box">
            <div className="feature-icon">🚀</div>
            <h3>Easy to Explore</h3>
            <p>Enjoy a simple and user-friendly experience.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">✨</div>
            <h3>Modern Design</h3>
            <p>Experience a clean and attractive interface.</p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">🔒</div>
            <h3>Secure Login</h3>
            <p>Sign in securely using Firebase Authentication.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
