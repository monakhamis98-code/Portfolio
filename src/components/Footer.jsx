import "../styles/footer.css"
import { useState,useEffect } from "react"

import { FaFacebookF } from "react-icons/fa"
import { FaLinkedinIn } from "react-icons/fa"
import { FaInstagram } from "react-icons/fa"
import { FaWhatsapp } from "react-icons/fa"
import { FaTelegramPlane } from "react-icons/fa"


export default function Footer(){
const [showButton,setShowButton]=useState(false)

useEffect(()=>{
    const handleScroll=()=>{
    if(window.scrollY>300){
    setShowButton(true)
    }else{
    setShowButton(false)
    }
    }
    window.addEventListener("scroll",handleScroll)
    return ()=> window.removeEventListener("scroll",handleScroll)
        },[])

        const scrollTop=()=>{
            window.scrollTo({
            top:0,
            behavior:"smooth"
            })
            }
            
            return(
                <footer className="footer">
                <div className="footer-container">
                <hr className="footer-line"/>
                <div className="footer-content">
                <p className="footer-copy">
                © 2026. All Rights Reserved
                </p>
                <p className="footer-dev">
                Development by Mona
                </p>

                <div className="footer-social">
<a href="https://www.facebook.com/share/1B7o5qSvSd/" className="social-icon">
<FaFacebookF/>
</a>

<a href="https://wa.me/963998280879" className="social-icon">
<FaWhatsapp/>
</a>

<a href="https://www.linkedin.com/in/mona-kh-87b1a4381" className="social-icon">
<FaLinkedinIn/>
</a>

<a href="https://t.me/mona_khamis" className="social-icon">
<FaTelegramPlane/>
</a>

<a href="https://www.instagram.com/mona.kh.5811877" className="social-icon">
<FaInstagram/>
</a>
        </div>

</div>
</div>
</footer>
)
}