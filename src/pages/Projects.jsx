import { Link } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import "../styles/projects.css"
import arrowImg from "../assets/icons/arrow.svg"

const BASE_URL = import.meta.env.BASE_URL;
export default function Projects(){

const [activeVideo, setActiveVideo] = useState(null)
const videoRef = useRef(null)
const previewRefs = useRef([])

useEffect(() => {
  const handleKey = (e) => {
    if(e.key === "Escape"){
      handleClose()
    }
  }
  window.addEventListener("keydown", handleKey)
  return () => window.removeEventListener("keydown", handleKey)
}, [])

const handleClose = () => {
  if(videoRef.current){
    videoRef.current.pause()
  }
  setActiveVideo(null)
}

const handleMouseEnter = (index) => {
  const vid = previewRefs.current[index]
  if(vid){
    vid.currentTime = 0
    vid.play()
  }
}

const handleMouseLeave = (index) => {
  const vid = previewRefs.current[index]
  if(vid){
    vid.pause()
    vid.currentTime = 0
  }
}

const projects = [
  {
    title:"Dental Center Management Platform",
    tech:"Html , Css , Javascript",
    img:`${BASE_URL}images/test.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787055753/test.mp4"
  },
  {
    title:"Dental Center Management",
    tech:"Html , Css , Javascript",
    img:`${BASE_URL}images/bright-smile.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787055469/bright-smile.mp4"
  },
  {
    title:"Learning Management System",
    tech:"Html - Css",
    img:`${BASE_URL}images/edu-press.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787051309/edu-press.mp4"
  },
  {
    title:"Real estate store",
    tech:"Html - Css ",
    img:`${BASE_URL}images/flora.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787051461/flora.mp4"
  },
  {
    title:"Product Display",
    tech:"Html - Css - JavaScript",
    img:`${BASE_URL}images/cozy.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787050519/cozy.mp4"
  },
  {
    title:"Project",
    tech:"Html - Css - JavaScript",
    img:`${BASE_URL}images/project1.png`,
    video:"https://res.cloudinary.com/mq7l9ho6/video/upload/v1787051610/project1.mp4"
  }
]


return(
  <>
  <section id="projects" className="projects">
  
  <div className="projects-header">
  <div>
  <p className="projects-sub">Portfolio</p>
  
  <h2>
  My Creative Works <br/>
  Latest <span>Projects</span>
  </h2>
  </div>
  
  <a
  href="https://github.com/monakhamis98-code"
  target="_blank"
  rel="noopener noreferrer"
  className="github-btn">
  View Github <span>↗</span>
  </a>
  
  </div>
  
  <div className="projects-grid">
  
  {projects.map((item,i)=>(
  
  <div 
  className="project-card" 
  key={i}
  onMouseEnter={() => handleMouseEnter(i)}
  onMouseLeave={() => handleMouseLeave(i)}
  >
  
  <div className="project-image">
  
  <img src={item.img} />
  
  <video
    ref={(el) => previewRefs.current[i] = el}
    src={item.video}
    muted
    loop
    className="preview-video"
  />
  
  <div 
  className="overlay"
  onClick={() => setActiveVideo(item.video)}
  >
  Show Project
  </div>
  
  </div>
  
  <div className="project-info">
  <div>
  <h3>{item.title}</h3>
  <p>{item.tech}</p>
  </div>
  
  <Link to={`/project/${i}`} className="arrow-btn">
  <img src={arrowImg} className="arrow-img" />
  </Link>
  
  </div>
  
  </div>
  
  ))}
  
  </div>
  
  </section>
  
  
  {activeVideo && (
  <div className="video-popup">
  
  <div className="video-overlay-bg" onClick={handleClose}></div>
  
  <div className="video-content">
  
  <button className="close-btn" onClick={handleClose}>✕</button>
  
  <video
  ref={videoRef}
  src={activeVideo}
  autoPlay
  controls
  className="video-player"
  />
  
  </div>
  
  </div>
  )}
  
  </>
  )
  }