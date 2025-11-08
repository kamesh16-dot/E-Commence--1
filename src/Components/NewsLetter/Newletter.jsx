import React from 'react'
import './Newletter.css'

const Newletter = () => {
  return (
    <div className='newsletter'>
      <h1>Get Exclusive Offers In Your Inbox</h1>
      <p>Subscribe to our newsletter and stay updated</p>
      <form>
        <input type="email" placeholder="Enter your email" required />
        <button type="submit">Subscribe</button>
      </form>
    </div>
  )
}

export default Newletter
