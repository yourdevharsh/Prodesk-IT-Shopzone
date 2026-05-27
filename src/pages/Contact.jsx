const Contact = () => {
  return (
    <div className="contact-container">
      <h2>Contact Support</h2>
      <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Your message" rows="5" required></textarea>
        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
