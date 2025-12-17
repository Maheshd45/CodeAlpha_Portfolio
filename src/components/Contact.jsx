
function Contact() {
  return (
    <section className="container py-5 mt-5 fade-in">
      <h1 className="text-center mb-5 slide-left">
        Get in <span className="text-info">touch</span>
      </h1>

      <div className="row g-5 align-items-center">
    
        <div className="col-md-5 slide-left">
          <h3>
            Let's <span className="text-info">talk</span>
          </h3>

          <p className="text-secondary mb-4">
            I’m currently available for freelance & full-time roles.
            <br />
            Feel free to send me a message anytime.
          </p>

          <ul className="list-unstyled fs-5">
            <li className="mb-3">
              📧 <span className="ms-2">maheshdasari2k21@gmail.com</span>
            </li>
            <li className="mb-3">
              📞 <span className="ms-2">+91 8978330204</span>
            </li>
            <li>
              📍 <span className="ms-2">Bengaluru, India</span>
            </li>
          </ul>
        </div>

    
        <div className="col-md-7 slide-right">
          <form className="card bg-dark text-white p-4 shadow">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Your name"
            />

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Your email"
            />

            <textarea
              className="form-control mb-3"
              rows="4"
              placeholder="Message"
            ></textarea>

            <button className="btn btn-info rounded-pill px-4">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
