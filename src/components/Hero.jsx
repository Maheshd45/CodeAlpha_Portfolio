import profile from "../assets/mahesh.jpeg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="min-vh-100 d-flex align-items-center text-center fade-in">
      <div className="container">
        <img
          src={profile}
          alt="Mahesh"
          width="180"
          className="rounded-circle border border-info border-4 mb-4 zoom-in profile-img"
        />

        <h1 className="slide-left">
          I'm <span className="text-info">Mahesh Dasari</span>
        </h1>

        <p className="text-secondary slide-right delay-1">
          Frontend Developer using React & Bootstrap
        </p>

        <div className="d-flex justify-content-center gap-3 mt-4 fade-in delay-2">
          <Link
            to="/contact"
            className="btn btn-info rounded-pill px-4"
          >
            Connect with me
          </Link>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-info rounded-pill px-4"
          >
            My Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
