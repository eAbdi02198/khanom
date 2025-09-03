import React from 'react'
import "./ZivarAlat.css"
import { Link } from 'react-router-dom'
export default function ZivarAlat() {
  return (
    <div>
            <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>
      <div className="zivar-page">
        <div className="zivar-page-container">

        <img src="/images/40.jpg" alt="" className="zivar-img1" />
        <img src="/images/41.jpg" alt="" className="zivar-img2" />
        <img src="/images/42.webp" alt="" className="zivar-img3" />
        <img src="/images/43.jpg" alt="" className="zivar-img4" />

        </div>
 
      </div>
    </div>
  )
}
