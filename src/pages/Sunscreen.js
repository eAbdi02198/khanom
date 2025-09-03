import React from 'react'
import "./Sunscreen.css"
import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
export default function Sunscreen() {
  return (
    <div className='sunscreen-page'>
          <Link to="/">
<img
  src="/images/header-img.jpeg"
  alt="Header"
  className="header-img"
/>
</Link>
<div className="sunscreen-page">
<div className="sunscreen-container">
<img src="./images/60.jpg" alt="" />

</div>

</div>

    </div>
  )
}
