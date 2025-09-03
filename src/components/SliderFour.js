import React from 'react';
import "./SliderFour.css";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { Container } from 'react-bootstrap';


export default function SliderFour() {
    let sliderfourdata = [
        {id:1,img:"/images/100.jpeg",link:"/special-offers"},
        {id:2,img:"/images/101.jpeg",link:"/mokammel"},
        {id:3,img:"/images/102.jpeg",link:"/hairmask"},
        {id:4,img:"/images/103.jpeg",link:"landing/anxiety"},
        {id:5,img:"/images/104.jpeg",link:"/mokammel"},
        {id:6,img:"/images/105.jpeg",link:"/special-offers"},
        {id:7,img:"/images/106.jpeg",link:"/skincare/cream"},
        {id:8,img:"/images/107.jpeg",link:"/skincare/mask"},
        {id:9,img:"/images/108.jpeg",link:"/zivaralat"}
    ];

    const settings = {
        dots: true,           // نمایش نقطه‌های پایین
        infinite: true,       // اسلاید بی‌نهایت
        speed: 500,           // سرعت حرکت
        slidesToShow: 1,      // تعداد تصویر در هر اسلاید
        slidesToScroll: 1,    // تعداد حرکت در هر بار
        autoplay: true,       // حرکت خودکار
        autoplaySpeed: 3000,  // زمان بین حرکت خودکار
        responsive: [         // ریسپانسیو برای موبایل و تبلت
            {
                breakpoint: 1024,
                settings: { slidesToShow: 3 }
            },
            {
                breakpoint: 768,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 480,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    return (
        <div className='sliderfour'>
      <Container>

      <Slider {...settings}>
                {sliderfourdata.map(item => (
                    <div key={item.id} className="slider-item">
                        <Link to={item.link}>
                            <img src={item.img} alt="" className="slider-img" />
                        </Link>
                    </div>
                ))}
            </Slider>

      </Container>
        </div>
    );
}
