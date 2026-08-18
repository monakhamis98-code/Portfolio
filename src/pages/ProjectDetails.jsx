import { Link } from "react-router-dom"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"

import "../styles/projectDetails.css"
import arrowImg from "../assets/icons/arrow.svg"
import demoIcon from "../assets/icons/demo.svg"
import screenIcon from "../assets/icons/screen.svg"

const BASE_URL = import.meta.env.BASE_URL;

export default function ProjectDetails(){

const { id } = useParams()
const [activeVideo, setActiveVideo] = useState(null)
const [activeImage, setActiveImage] = useState(null)
const [activeBtn, setActiveBtn] = useState("next")

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "smooth" 
  })
}, [id])   

const projects = [
    {
    title:"Dental Center Management Platform",
    date:"14-7-2024",
    desc:"A comprehensive web-based platform designed to streamline and manage all operations within a dental center. The system allows administrators to efficiently handle patient records, appointment scheduling, doctor management, and treatment tracking in one centralized interface. It focuses on improving workflow efficiency, reducing manual errors, and providing a user-friendly experience for both staff and patients. The platform also emphasizes responsive design and clean UI to ensure accessibility across all devices.",
    languages:"Html , Css , Javascript",
    framework:"Bootstrap",
    libraries:"Vue.js",
    img:`${BASE_URL}images/test.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787055753/test.mp4",
    github:"https://github.com/monakhamis98-code/dental-platform.git",
    live:"https://monakhamis98-code.github.io/dental-platform/"
    },
    
    {
    title:"Dental Center Management",
    date:"14-10-2023",
    desc:"A modern clinic management system that simplifies the daily operations of dental centers. It includes features such as appointment booking, patient information management, and service organization. The project focuses on delivering a clean and intuitive interface while maintaining strong performance and usability. Built with a component-based structure, it ensures scalability and maintainability, making it suitable for small to medium-sized clinics.",
    languages:"Html , Css , Javascript",
    framework:"Bootstrap",
    libraries:"Vue.js",
    img:`${BASE_URL}images/bright-smile.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787055469/bright-smile.mp4",
    github:"https://github.com/monakhamis98-code/bright-smile.git",
    live:"https://monakhamis98-code.github.io/bright-smile/"
    },
    
    {
    title:"Learning Management System",
    date:"2-12-2025",
    desc:"An online learning platform designed to provide educational content in an organized and interactive way. It enables users to browse courses, view lessons, and explore structured learning paths. The project focuses on user experience and clean layout design, ensuring that content is easy to navigate and visually appealing. It demonstrates strong front-end structuring and responsive behavior across different screen sizes.",
    languages:"Html , Css",
    framework:"Bootstrap",
    libraries:"....",
    img:`${BASE_URL}images/edu-press.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787051309/edu-press.mp4",
    github:"https://github.com/monakhamis98-code/EduPress.git",
    live:"https://monakhamis98-code.github.io/EduPress/"
    },
    
    {
    title:"Real estate store",
    date:"9-11-2024",
    desc:"A real estate web interface that showcases property listings in a clean and modern layout. Users can explore available properties, view detailed information, and navigate through visually appealing sections. The design emphasizes clarity, spacing, and responsiveness to provide a smooth browsing experience. This project highlights strong UI/UX practices and structured layout techniques باستخدام Bootstrap.",
    languages:"Html , Css",
    framework:"Bootstrap",
    libraries:"....",
    img:`${BASE_URL}images/flora.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787051461/flora.mp4",
    github:"https://github.com/monakhamis98-code/Flora.git",
    live:"https://monakhamis98-code.github.io/Flora/"
    },
    
    {
    title:"Product Display",
    date:"13-12-2025",
    desc:"A dynamic product showcase interface that presents items in an attractive and interactive way. The project includes hover effects, responsive layouts, and clean component structuring to enhance user engagement. It focuses on front-end interactivity باستخدام JavaScript, allowing users to explore products بسهولة. The design ensures consistency and adaptability across various screen sizes.",
    languages:"Html , Css , Javascript",
    framework:"Bootstrap",
    libraries:"....",
    img:`${BASE_URL}images/cozy.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787050519/cozy.mp4",
    github:"https://github.com/monakhamis98-code/Cozy.git",
    live:"https://monakhamis98-code.github.io/Cozy/"
    },
    
    {
    title:"Project",
    date:"28-12-2025",
    desc:"A simple front-end project built to demonstrate core web development skills, including layout design, responsiveness, and basic interactivity. Despite its simplicity, it focuses on clean code structure and good UI practices. It serves as a foundational project that highlights the understanding of HTML, CSS, and JavaScript fundamentals.",
    languages:"Html , Css , Javascript",
    framework:"Bootstrap",
    libraries:"....",
    img:`${BASE_URL}images/project1.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787051610/project1.mp4",
    github:"https://github.com/monakhamis98-code/project1.git",
    live:"https://monakhamis98-code.github.io/project1/"
    }
    ]

    const project = projects[id]

    if(!project) return <h2>Not Found</h2>
    
    return(
    <section className="project-details">
    
    <div className="details-container">
    
    <div className="details-image">
    
    <img src={project.img} />
    
    <div className="details-overlay">
    
    <button className="overlay-btn image-btn" onClick={()=>setActiveImage(project.img)}>
      <img src={screenIcon} alt="Fullscreen Image"/>
    </button>
    
    <button className="overlay-btn video-btn" onClick={()=>setActiveVideo(project.video)}>
      <img src={demoIcon} alt="Demo Video"/>
    </button>
    </div>
    
    </div>
    
    <div className="details-content">
    
    <div className="title-row">
      <h2>{project.title}</h2>
      
      <a href={project.live} target="_blank" className="arrow-btn-top">
        <img src={arrowImg} />
      </a>
    </div>
    
    
    <p className="date">{project.date}</p>
    <p className="desc">{project.desc}</p>
    
    <p><strong>Basic Languages :</strong> <span>{project.languages}</span></p>
    <p><strong>Framework :</strong> <span>{project.framework}</span></p>
    <p><strong>Libraries :</strong> <span>{project.libraries}</span></p>
    
    <a href={project.github} target="_blank" className="repo-btn">
    Github Repo
    </a>
    
    </div>
    
    </div>
    
    <div className="related-projects">
    
    <div className="projects-header">
    <div>
    <p className="projects-sub">Portfolio</p>
    <h2>The Best <span>Projects</span></h2>
    </div>
    
    <div className="slider-buttons">
    
    <button 
    className={`slider-btn prev ${activeBtn === "prev" ? "active" : ""}`}
    onClick={()=>{
      document.querySelector(".slider").scrollBy({left:-390,behavior:"smooth"})
      setActiveBtn("prev")
    }}
    >
    <span>›</span>
    </button>
    
    <button 
    className={`slider-btn next ${activeBtn === "next" ? "active" : ""}`}
    onClick={()=>{
      document.querySelector(".slider").scrollBy({left:390,behavior:"smooth"})
      setActiveBtn("next")
    }}
    >
    <span>›</span>
    </button>
    
    </div>
    
    </div>
    
    <div className="slider">
    
    {projects.map((item,i)=>(
    
    <div className="slide-card" key={i}>
    
    <img src={item.img}/>
    
    <div className="slide-info">
    
    <div>
    <h3>{item.title}</h3>
    <p>{item.languages}</p>
    </div>
    
    <Link to={`/project/${i}`} className="arrow-btn">
    <img src={arrowImg} className="arrow-img" />
    </Link>
    
    </div>
    </div>
    ))}
    </div>
    </div>
    
    {activeVideo && (
    <div className="popup" onClick={()=>setActiveVideo(null)}>
    <video src={activeVideo} autoPlay controls />
    </div>
    )}
    
    {activeImage && (
    <div className="popup" onClick={()=>setActiveImage(null)}>
    <img src={activeImage}/>
    </div>
    )}
    
    </section>
    )
    }