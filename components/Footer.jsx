import React from 'react'
import Image from 'next/image'
import logo from '../src/assets/Logo.png'
import {GrFacebookOption, GrTwitter, GrLinkedinOption} from 'react-icons/gr'

const Footer = () => {
  return (
    <footer>
      <div className='footer'>
        <div className='logo'>
          <Image src={logo} width={415} height={166} alt='logo' />
          <p>A modern digital marketplace offering handpicked software tools, eBooks, templates, and assets—everything you need to power your online journey.</p>
          <div className='icon-container'>
            <div><GrTwitter size={20} /></div>
            <div><GrFacebookOption size={20} /></div>
            <div><GrLinkedinOption size={20} /></div>
          </div>
        </div>

        <div className='footer-links'>
          <h3>Company</h3>
          <ul>
            <li>About</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
            <li>How it Works</li>
            <li>Contact Us</li>
          </ul>
        </div>

        <div className='footer-links'>
          <h3>Support</h3>
          <ul>
            <li>Support</li>
            <li>Quick Chat</li>
          </ul>
        </div>

        <div className='footer-links'>
          <h3>Contact</h3>
          <ul>
            <li>Whatsapp</li>
            <li>Telegram</li>
          </ul>
        </div>
      </div>

      <div className='copyright'>
      <p>Copyright © {new Date().getFullYear()} Seif Market</p>
        <p>Design by <span>Seif Design Studio</span></p>
        <p>Code by <span>seifeslimene on github</span></p>
      </div>
    </footer>
  )
}

export default Footer
