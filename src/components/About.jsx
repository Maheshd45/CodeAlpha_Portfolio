
import { useEffect, useState } from "react";

function About() {
  const [skillsLoaded, setSkillsLoaded] = useState(false);

  useEffect(() => {
    setSkillsLoaded(true);
  }, []);

  const skills = [
    { name: "HTML & CSS", percent: 90 },
    { name: "JavaScript", percent: 80 },
    { name: "React JS", percent: 85 },
    { name: "Next JS", percent: 70 },
  ];

  return (
    <section className="container py-5 fade-in">
      <h2 className="text-center mb-5 slide-left">
        About <span className="text-info">Me</span>
      </h2>

      {skills.map((skill, i) => (
        <div key={i} className="mb-4 slide-right">
          <div className="d-flex justify-content-between">
            <span>{skill.name}</span>
            <span>{skill.percent}%</span>
          </div>

          <div className="progress" style={{ height: "25px" }}>
            <div
              className="progress-bar bg-info"
              style={{
                width: skillsLoaded ? `${skill.percent}%` : "0%",
                transition: "width 2s ease",
              }}
            ></div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default About;
