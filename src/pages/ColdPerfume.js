import React from 'react'
import { Link } from 'react-router-dom'
import "./ColdPerfume.css"
import Footer from '../components/Footer'
export default function ColdPerfume() {
  return (
    <div className='cold-perfume'>
    <Link to="/">
<img
  src="/images/header-img.jpeg"
  alt="Header"
  className="header-img"
/>
</Link>
<div className="cold-perfume-page">
<div className="cold-perfume-container">

<img src="/images/50.jpg" alt="" className="zivar-img1" />
<img src="/images/51.webp" alt="" className="zivar-img2" />
<img src="/images/52.jpg" alt="" className="zivar-img3" />
<img src="/images/54.jpg" alt="" className="zivar-img4" />

</div>

</div>

</div>
  )
}

