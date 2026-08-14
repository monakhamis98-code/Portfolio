import "../styles/about.css";

const skills = [
  { name: "HTML5", percent: 90 },
  { name: "CSS3", percent: 85 },
  { name: "JavaScript", percent: 95 },
  { name: "React", percent: 90 },
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-wrapper">

        <div className="about-image">
        <img alt="About" className="about-img" />
        </div>

        <div className="about-content">
          <h2>About Me</h2>

          <p>
            I’m a Frontend Developer passionate about building clean, responsive,
            and user-friendly interfaces.
          </p>

          <div className="skills">
            {skills.map((skill, i) => (
              <div className="skill" key={i}>
                <div className="skill-title">{skill.name}</div>

                <div className="skill-bar">
                  <div
                    className="skill-progress"
                    style={{ width: `${skill.percent}%` }}
                  >
                    <div className="skill-tooltip">
                      {skill.percent}%
                      <span className="tooltip-arrow"></span>
                    </div>
                    <span className="skill-dot"></span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}