const services = [
  {
    title: "Web Design",
    desc: "Modern and visually appealing website designs tailored to your brand.",
  },
  {
    title: "React Development",
    desc: "Fast and scalable single-page applications built using React.",
  },
  {
    title: "UI Design",
    desc: "Clean, intuitive, and user-friendly interface designs.",
  },
  {
    title: "Responsive Websites",
    desc: "Websites that work perfectly on mobile, tablet, and desktop devices.",
  },
  {
    title: "Landing Pages",
    desc: "High-converting landing pages optimized for marketing and sales.",
  },
  {
    title: "Portfolio Sites",
    desc: "Professional portfolio websites to showcase your skills and projects.",
  },
];

function Services() {
  return (
    <section className="container py-5 mt-5 fade-in">
      <h2 className="text-center mb-5 slide-left">
        My <span className="text-info">Services</span>
      </h2>

      <div className="row g-4">
        {services.map((service, i) => (
          <div className="col-md-4 fade-in delay-1" key={i}>
            <div className="card bg-dark text-white p-4 h-100 text-center shadow service-card">
              <h1 className="text-info">
                {String(i + 1).padStart(2, "0")}
              </h1>

              <h4>{service.title}</h4>

              <p className="text-secondary">
                {service.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;


