import React from 'react'
import './BodySection.css'

function BodySection() {
  return (
    <main className="body-section">
      {/* Hero Image Section */}
      <div className="hero-image-section">
        <div className="hero-image-container">
          <img
            src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200"
            alt="Massage Therapy"
            className="actual-hero-image"
          />
        </div>
      </div>

      <div className="hero-section">
        <div className="container">
          <h2 className="hero-title">Think Health. Think Massage.</h2>
          <p className="hero-text">
            We are open 9am to 6pm; Monday through Sunday. If you would like to 
            schedule an appointment with us, please call us at 987-654-3210 today!
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">LEARN MORE ABOUT US</button>
            <button className="btn btn-secondary">CONTACT US TODAY</button>
          </div>
        </div>
      </div>

      <div className="content-section">
        <div className="container">
          <p className="intro-text">
            Are you looking for a professional, registered massage therapist? 
            Sample Massage Therapy has 4 registered massage therapists who can 
            provide clinical massage.
          </p>

          <div className="features">
            <div className="feature-item">
              <p>
                We are committed to your long term health and well-being. Our 
                multi-disciplinary clinic provides a balanced approach to a 
                healthy lifestyle. Enhance your health and improve your 
                performance with our treatments.
              </p>
            </div>
            <div className="feature-item">
              <p>
                We welcome you to come explore all the benefits you'll enjoy 
                as one of our valued guests. Our professional staff is 
                committed to offering the best massage therapy in Mainland.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="info-section">
        <div className="container">
          <div className="business-info">
            <h3>Family Wellness Massage Therapy</h3>
            <p>9876 Main Street, Suite 123, Mainland, ML12345</p>
            <p>Phone: 987.654.3210</p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default BodySection