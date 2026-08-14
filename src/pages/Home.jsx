import "../styles/home.css";
import profileImg from "../assets/images/monaaa.png";
import linesImg from "../assets/images/Lines.png";
import cvFile from "../assets/files/MonaKhamis_CV.pdf";

export default function Home() {
  return (
    <section id="home" className="home">
      <div className="home-blur"></div>
      <img src={linesImg} className="lines-img" alt="" />
      <div className="home-wrapper">
        <div className="home-text">
          <h1>
            <span className="hey">HEY!</span>{" "}
            <span className="bold">I’m Mona,</span>
            <br />
            <span className="bold developer">Frontend Developer</span>
          </h1>

          <p>
            Agency-quality Webflow websites with <br /> the personal touch of a
            freelancer.
          </p>

          <a href={cvFile} download className="cv-btn">
            Download Cv
          </a>
        </div>

        <div className="home-image">
          <img src={profileImg} className="profile-img" alt="Mona" />
        </div>
      </div>

      <div className="home-divider">
        <span className="divider-dot outer">
        <span className="divider-dot middle">
        <span className="divider-dot inner">
        </span>
        </span>
      </span>
      </div>
    </section>
  );
}