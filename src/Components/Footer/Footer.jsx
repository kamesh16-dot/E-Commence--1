import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.png' 
import instagram_icon from '../Assets/instagram_icon.png' 
import pintester_icon from '../Assets/pintester_icon.png' 
import whatsapp_icon from '../Assets/whatsapp_icon.png' 




const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-logo">
        <img src={footer_logo} alt="footer logo" />
        <p>SHOPIFY</p>
      </div>
        <div className="footer-links">
            <ul>
                <li>Company</li>
                <li>Products</li>
                <li>Offers</li>
                <li>About Us</li>
                <li>Contact Us</li>

            </ul>
        </div>
        <div className="footer-sc-icon">
            <div className="footer-sc-container">
                <img src={instagram_icon} alt="" />
            </div>
             <div className="footer-sc-container">
                <img src={pintester_icon} alt="" />
            </div>
             <div className="footer-sc-container">
                <img src={whatsapp_icon} alt="" />
            </div>
        </div>
        <hr />
        <p className='footer-copy'>© 2025 SHOPIFY. All rights reserved.</p>
       
    </div>
  )
}

export default Footer
