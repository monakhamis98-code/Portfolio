import "../styles/contact.css"
import { useState, useEffect } from "react"
import emailjs from "@emailjs/browser"

import phoneIcon from "../assets/icons/phone.svg"
import mailIcon from "../assets/icons/mail.svg"
import locationIcon from "../assets/icons/location.svg"

export default function Contact(){

    const [form,setForm]=useState({
    name:"",
    email:"",
    phone:"",
    message:"",
    website:""
    })

    const [error,setError]=useState("")
    const [loading,setLoading]=useState(false)
    const [toast,setToast]=useState("")
    const [sent,setSent]=useState(false)

    useEffect(()=>{
        const boxes = document.querySelectorAll(".info-box")
        
        const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry=>{
        if(entry.isIntersecting){
        entry.target.classList.add("show")
        }
        })
        },{ threshold:0.3 })
        
        boxes.forEach(box=>observer.observe(box))
        return ()=> observer.disconnect()
        
        },[])
        
        const handleChange=(e)=>{
        setForm({
        ...form,
        [e.target.name]:e.target.value
        })
        }
        
        const validateEmail=(email)=>{
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        }
        
        const handleSubmit=(e)=>{
        e.preventDefault()
        
        if(form.website) return
        
        if(!validateEmail(form.email)){
        setError("Please enter a valid email")
        return
        }

        setError("")
        setLoading(true)
        
        emailjs.send(
        "service_3raoo1e",
        "template_fuz79kj",
        {
        name:form.name,
        email:form.email,
        phone:form.phone,
        message:form.message,
        },
        "LP_COFFVJxaGqkerR"
        )
        
        .then(()=>{
        setLoading(false)
        setSent(true)
        setToast("Message sent successfully 🎉")
        
        setForm({
        name:"",
        email:"",
        phone:"",
        message:"",
        website:""
        })
        
        setTimeout(()=>{
        setToast("")
        setSent(false)
        },3000)
        })
        
        .catch(()=>{
        setLoading(false)
        setError("Something went wrong")
        })
        }
        
        return(

            <section id="contact" className="contact">
            <div className="contact-container">
            
            <div className="contact-title">
            <p className="contact-sub">Contact</p>
            <h2>Let’s Discuss Your <span>Project</span></h2>
            </div>
            
            <div className="contact-content">
            <div className="contact-info">
            
            <a href="https://wa.me/963998280879" className="info-box">
            <div className="icon-box"><img src={phoneIcon}/></div>
            <div>
            <p className="info-title">Call me</p>
            <p className="info-text">+963998280879</p>
            </div>
            </a>
            
            <a 
            href="https://mail.google.com/mail/?view=cm&to=monakhamis98@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="info-box">
            <div className="icon-box"><img src={mailIcon}/></div>
            <div>
            <p className="info-title">Email me</p>
            <p className="info-text">monakhamis98@gmail.com</p>
            </div>
            </a>
            
            <a href="https://www.google.com/maps?q=Suqba,Damascus,Syria" target="_blank" className="info-box">
            <div className="icon-box"><img src={locationIcon}/></div>
            <div>
            <p className="info-title">Address</p>
            <p className="info-text">Suqba, Damascus</p>
            </div>
            </a>
            </div>
            
            <form className="contact-form" onSubmit={handleSubmit}>
            <input type="text" name="website" style={{display:"none"}} value={form.website} onChange={handleChange}/>
            
            <div className="form-row">
            <div className="input-group">
            <input name="name" value={form.name} onChange={handleChange} required/>
            <label>Full name</label>
            </div>
            
            <div className="input-group">
            <input type="email" name="email" value={form.email} onChange={handleChange} required/>
            <label>Email</label>
            </div>
            </div>
            
            <div className="input-group">
            <input
            name="phone"
            value={form.phone}
            onChange={(e)=>{
            const onlyNumbers = e.target.value.replace(/\D/g,"")
            setForm({...form, phone: onlyNumbers})
            }}
            />
            <label>Phone</label>
            </div>
            
            <div className="input-group">
            <textarea name="message" value={form.message} onChange={handleChange} required/>
            <label>Message</label>
            </div>
            
            <button className={`send-btn ${sent ? "sent" : ""}`} disabled={loading}>
            
            {loading ? (
            <span className="spinner"></span>
            ) : sent ? (
            "✔ Sent"
            ) : (
            "Send Message"
            )}
            </button>
            
            {error && <p className="error">{error}</p>}
            </form>
            </div>
            </div>
            {toast && <div className="toast">{toast}</div>}
            </section>
            )
            }