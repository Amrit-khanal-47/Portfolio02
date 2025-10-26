import React from 'react'
import { IoLogoDiscord } from "react-icons/io5";
import { FaFacebookSquare ,  FaDribbble ,FaInstagram ,FaBehance} from "react-icons/fa";

function Footer() {
  return (
    <div className='footer'>
        <div className="footer-wrapper">


        <div className="footer-wrapper-content">
          <h2>Let's work together</h2>
          <p>This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com</p>
          <div className='footer-wrapper-content-icons'>
            <IoLogoDiscord />
            <FaFacebookSquare />
            <FaDribbble />
            <FaInstagram />
            <FaBehance />
          </div>
        </div>



        <div className="footer-wrapper-form">
            <div className='footer-wrapper-form-text'>
                <input type='textarea'placeholder='Name'/>
            </div>
            <div className='footer-wrapper-form-text'> 
                <input type='email'placeholder='Email'/>
                </div>
                <div className="footer-wrapper-form-message">
        <textarea placeholder='Type your message here'/>
      </div>

      <div className='footer-wrapper-form-button'>
        <button>Submit</button>
      </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
