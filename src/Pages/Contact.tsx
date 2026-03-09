import "./Contact.css";

function Contact() {
  return (
    <>
      <div className="contact-container">
        <h1>Contact Us</h1>
        
        <div className="contact-info">
          <div className="contact-info-card">
            <h3>Address</h3>
            <p>
              University of Bumatay<br/>
              123 Education Avenue<br/>
              Bumatay City, BC 12345
            </p>
          </div>
          
          <div className="contact-info-card">
            <h3>Phone</h3>
            <p>
              <strong>Main Office:</strong> (123) 456-7890<br/>
              <strong>Admissions:</strong> (123) 456-7891<br/>
              <strong>Support:</strong> (123) 456-7892
            </p>
          </div>
          
          <div className="contact-info-card">
            <h3>Email</h3>
            <p>
              <strong>General:</strong> info@bumatay.edu<br/>
              <strong>Admissions:</strong> admissions@bumatay.edu<br/>
              <strong>Support:</strong> support@bumatay.edu
            </p>
          </div>
        </div>

        
      </div>
    </>
  )
}

export default Contact;

