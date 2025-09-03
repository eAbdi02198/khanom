import React from 'react'
import "./Slide.css"
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Slide() {
  return (
    <div className='slide-page'>
      <Container className="slide-container">
        <Link to="/categories/makeup"><img src="/images/110.jpeg" alt="Slide 1" /></Link>
        <Link to="/categories/electronic-devices">  <img src="/images/112.jpeg" alt="Slide 2" /></Link>
      
      </Container>
    </div>
  )
}
