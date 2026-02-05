import "../styles/Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <h2 className="contact-title">Contact Us</h2>

      <div className="contact-container">
        <form className="contact-form">
          <input
            type="text"
            placeholder="Name*"
            required
          />

          <input
            type="email"
            placeholder="Email*"
            required
          />

          <textarea
            placeholder="Your Message*"
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
