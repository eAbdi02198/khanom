import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';
import "./SliderOne.css"
import { Link } from 'react-router-dom';

let areysliderone = [
    {id: 1, img: "./images/1.jpeg", link: "/landing/game1"},
    {id: 2, img: "./images/2.jpeg", link: "landing/anxiety"},
    {id: 3, img: "./images/3.gif", link: "/brands/kalista"},
  
    {id: 5, img: "./images/5.gif", link: "/brands/ginagen"},
    {id: 6, img: "./images/6.jpeg", link: "/brands/ardene"},
    {id: 7, img: "./images/7.gif", link: "/brands/jute"},
    {id: 8, img: "./images/8.jpeg", link: "/brands/dermalog"},
    {id: 9, img: "./images/9.gif", link: "/brands/areuok"},
    {id: 10, img: "./images/10.jpeg", link: "/brands/ovoka"},
];

export default function SliderOne() {
  return (
    <div className="slider-one">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        spaceBetween={40}
        slidesPerView={1.5} // همزمان 3 تا اسلاید نمایش داده می‌شوند
      >
        {areysliderone.map((slide) => (
          <SwiperSlide key={slide.id}>
            <Link to={slide.link}><img src={slide.img} alt={`slide-${slide.id}`} style={{width:"100%", borderRadius:"12px"}} /></Link>
           
            
       
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
