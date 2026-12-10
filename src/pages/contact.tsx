export default function Contact() {
  return (
    <main className="contact-page">

      <section className="contact-hero">

        <p className="section-subtitle">
          WE&apos;D LOVE TO HEAR FROM YOU
        </p>

        <h1>Get in Touch</h1>

        <p>
          Have a question? We would love to hear from you.
          Let us know how we can help.
        </p>

      </section>

      <section className="contact-main">

        <div className="contact-form-section">

          <p className="section-subtitle">
            CONTACT US
          </p>

          <h2>Send us a message</h2>

          <p className="contact-description">
            Fill out the form below and we&apos;ll get
            back to you as soon as possible.
          </p>

          <form className="contact-form">

            <div className="contact-form-group">
              <label htmlFor="name">Your Name</label>

              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your name"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
              />
            </div>

            <div className="contact-form-group">
              <label htmlFor="message">Message</label>

              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Write your message..."
              />
            </div>

            <button type="submit" className="contact-submit-button">
              Send Message
            </button>

          </form>

        </div>

        <div className="contact-info-section">

          <div className="contact-info-intro">

            <h2>Contact Information</h2>

            <p>
              We&apos;re always happy to help you with
              your questions and shopping experience.
            </p>

          </div>

          <div className="contact-info-card">

            <h3>Email</h3>

            <p>support@lumina.com</p>

          </div>

          <div className="contact-info-card">

            <h3>Phone</h3>

            <p>+91 9870456321</p>

          </div>

          <div className="contact-info-card">

            <h3>Location</h3>

            <p>Kerala, India</p>

          </div>

          <div className="contact-message">

            <h3>We&apos;re here for you</h3>

            <p>
              Your satisfaction matters to us.
              Feel free to reach out whenever you need assistance.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}