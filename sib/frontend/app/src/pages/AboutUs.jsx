import Navbar from "../components/Navbar";
import "./AboutUs.css";

const AboutUs = () => {
  return (
    <div className="about-page">
      <Navbar />

      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Sunbeam</h1>
        <p>
          Empowering professionals with cutting-edge training and solutions
          since the late 90's
        </p>
      </div>

      <div className="container my-5">
        {/* Philosophy */}
        <div className="about-card">
          <h3>💡 Our Philosophy</h3>
          <p>
            At Sunbeam we believe retaining a competitive edge is imperative for
            any individual in today's professional world. Companies are
            restructuring their organizations & reengineering their business
            processes. The challenges are demanding, but the rewards are
            promising.
          </p>
        </div>

        {/* Expertise & Success */}
        <div className="row g-4 mt-4">
          <div className="col-md-6">
            <div className="about-subcard">
              <h4>⭐ Our Expertise</h4>
              <p>
                Sunbeam delivers industry-oriented training with effective
                solutions and time-critical support, enabling long-term
                professional growth.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div className="about-subcard">
              <h4>🏆 Our Success</h4>
              <p>
                Our success is built on innovative training methodologies,
                industry-relevant programs, and a proven transformation record.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;



