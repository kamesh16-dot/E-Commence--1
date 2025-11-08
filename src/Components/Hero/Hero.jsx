import React from 'react'
import './Hero.css'
import hand_icon from '../Assets/hand_icon.png'
import arrow_icon from '../Assets/arrow.png'
import hero_img from '../Assets/hero_image.png'


const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>New Arrivals Only</h2>
        <div>
          <div className='hand-icon'>
            <p>NEW</p>
            <img src={hand_icon} alt="hand icon" /> 
          </div>
          <p>Collections</p>
          <p>For Everone</p>
        </div>
        <div className="hero-button-l">
            <div className='d1'>Latest Collections</div>
            <img src={arrow_icon } alt="" />
        </div>
      </div>

      <div className="hero-right">
        <img src={hero_img} alt="hero img" />
      </div>
    </div>
  )
}

export default Hero
