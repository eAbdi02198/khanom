import React from 'react'
import "./Home.css"
import Header from '../components/Header'
import SliderOne from '../components/SliderOne'
import SliderTow from '../components/SliderTow'
import SliderTHree from '../components/SliderTHree'
import Porforosh from '../components/Porforosh'
import Another from '../components/Another'
import SliderFour from '../components/SliderFour'
import Slide from '../components/Slide'
import Footer from '../components/Footer'
export default function Home() {
  return (
    <div className='home-page'>
        <Header></Header>
        <SliderOne></SliderOne>
        <SliderTow></SliderTow>
      <SliderTHree></SliderTHree>
      <Porforosh></Porforosh>
      <Another></Another>
      <SliderFour></SliderFour>
      <Slide></Slide>
      <Footer></Footer>
    </div>
  )
}
