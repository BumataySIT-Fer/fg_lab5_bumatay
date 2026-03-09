import "./About.css";

function About() {
  return (
    <>
      <div className="about-container">
        <h1>About University of Bumatay</h1>
        
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>To provide exceptional education that prepares students for successful careers and meaningful contributions to society.</p>
        </div>

        <div className="about-section">
          <h2>Our Vision</h2>
          <p>To be a leading university recognized for academic excellence, innovation, and community engagement.</p>
        </div>

        <div className="about-section">
          <h2>Our Values</h2>
          <ul>
            <li>Excellence in Teaching and Learning</li>
            <li>Integrity and Ethical Standards</li>
            <li>Innovation and Research</li>
            <li>Diversity and Inclusion</li>
            <li>Community Service</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>History</h2>
          <p>Founded with a commitment to excellence, the University of Bumatay has been shaping minds and building futures for generations. Our dedicated faculty and state-of-the-art facilities continue to provide world class education.</p>
        </div>
      </div>
    </>
  )
}

export default About;
