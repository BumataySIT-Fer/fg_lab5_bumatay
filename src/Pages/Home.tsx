import "./Home.css";

function Home() {
  return (
    <>
      <div className="home-hero">
        <div className="home-hero-content">
          <h1>Welcome to University of Bumatay</h1>
          <p>Empowering minds, shaping futures</p>
        </div>
      </div>

      <div className="home-programs">
        <div className="home-programs-content">
          <h2>Our Programs</h2>
          <div className="programs-grid">
            <div className="program-card">
              <h3>Engineering</h3>
              <p>Cutting-edge programs in software, civil, and mechanical engineering.</p>
            </div>
            <div className="program-card">
              <h3>Business</h3>
              <p>Prepare for leadership roles with our comprehensive business programs.</p>
            </div>
            <div className="program-card">
              <h3>Sciences</h3>
              <p>Explore biology, chemistry, physics, and other scientific disciplines.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home;

