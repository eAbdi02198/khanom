import React from "react";
import "./SliderTHree.css";
import { Container } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router-dom";

export default function SliderTHree() {
  let sliderthreeinfos = [
    { id: 1, img: "/images/30.jpeg", link: "/zivaralat" },
    { id: 2, img: "/images/32.jpeg",link:"/coldperfume" },
    { id: 3, img: "/images/33.jpeg",link:"/sunscreen" },
    { id: 4, img: "/images/34.jpeg" ,link:"/hairmask"},
    { id: 5, img: "/images/35.jpeg",link:"/hidroderm" },
  ];

  return (
    <div className="slider-three">
      <Container>
        <Swiper
          slidesPerView={1}
          spaceBetween={20}
          navigation={true}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          modules={[Navigation, Autoplay]}
        >
          {sliderthreeinfos.map((item) => (
            <SwiperSlide key={item.id}>
              {item.link ? (
                <Link to={item.link} className="product-link">
                  <div className="slider-three-card">
                    <img src={item.img} alt={`slide-${item.id}`} />
                  </div>
                </Link>
              ) : (
                <div className="slider-three-card">
                  <img src={item.img} alt={`slide-${item.id}`} />
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
}
