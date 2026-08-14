import { useEffect, useState } from "react";
import "../styles/education.css";

import bgShapes from "../assets/images/bg.png";
import bottomBg from "../assets/images/bottom.png";

export default function Education() {

        const [showTop,setShowTop] = useState(false)
        useEffect(()=>{
        const handleScroll=()=>{
        if(window.scrollY > 1200){
        setShowTop(true)
        }else{
        setShowTop(false)
        }
        }

        window.addEventListener("scroll",handleScroll)
        return ()=>window.removeEventListener("scroll",handleScroll)
        },[])
        const scrollTop=()=>{
        window.scrollTo({
        top:0,
        behavior:"smooth"
        })
        }

        return (
                <section id="education" className="education">
                <img src={bgShapes} className="edu-bg top"/>
                <div className="edu-container">
                <div className="edu-title">
                <p className="edu-sub">Education and Experience</p>
                <h2>Education & Experience</h2>
                </div>

                <div className="edu-grid">
                <div className="timeline">
                <div className="timeline-item">
                <div className="circle"></div>
                
                <div className="text">
                <h3>Frontend Developer (React)</h3>
                        <p>
                        Building responsive and modern web applications using React, 
                        focusing on clean UI and smooth user experience.
                        </p>
                </div>
                </div>

                <div className="timeline-line"></div>
                <div className="timeline-item">
                <div className="circle"></div>
                <div className="text">
                <h3>Frontend UI Engineer</h3>
                        <p>
                        Converting Figma designs into pixel-perfect websites using 
                        HTML, CSS, and modern layout techniques.
                        </p>
                </div>
                </div>
                </div>
                <div className="timeline">
                <div className="timeline-item">
                <div className="circle"></div>
                
                <div className="text">
                <h3>Computer Science Background</h3>
                        <p>
                        Studied programming fundamentals, problem solving, and 
                        software development concepts.
                        </p>
                </div>
                
                </div>
                <div className="timeline-line"></div>
                <div className="timeline-item">
                <div className="circle"></div>
                <div className="text">
                <h3>Continuous Learning & Development</h3>
                        <p>
                        Continuously learning new technologies like React, improving 
                        skills through real-world projects and practice.
                        </p>
                </div>
                </div>
                </div>
                </div>
                
                <img src={bgShapes} className="edu-bg middle" alt="" />
                <div className="contact-banner">
                <img src={bottomBg} className="banner-bg"/>
                <div className="banner-content">
                <div>
                <h3>Try me out, risk free!</h3>
                <p>
                If you're not happy with the design after the first draft,<br></br>
                I'll refund your deposit, <span>no questions asked</span>
                </p>
                </div>
                <a href="#contact" className="banner-btn">
                Contact <span>→</span>
                </a>
                </div>
                </div>
                {showTop && (
                <button className="scrollTop" onClick={scrollTop}>
                <span>↑</span>
                </button>
                )}
                </div>
                </section>
                )
                }
