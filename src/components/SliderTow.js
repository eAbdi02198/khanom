import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';

import './SliderTow.css';
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useAxiosUrl from "../useAxiosUrl"
export default function SliderTow() {
    const allproducts = useAxiosUrl("http://localhost:3000/products");
  let slidertowpro = [
  {id:0,
    name:"",
    brand:"",
    category:"",
    price:"",
    discount:"",
    stock:"",
    image:"",
    description:""
  }
  ,
    {
      id: 1,
      name: "کرم مرطوب‌کننده",
      brand: "لورال",
      category: "مراقبت صورت",
      price: 120000,
      discount: 10,
      stock: 25,
      image: "/images/20.jpg",
      description: "کرم مرطوب‌کننده پوست با ویتامین E و مناسب انواع پوست."
    },
    {
      id: 2,
      name: "شامپو تقویتی",
      brand: "گارنیر",
      category: "مراقبت مو",
      price: 95000,
      discount: 5,
      stock: 30,
      image: "/images/21.jpg",
      description: "شامپو برای تقویت و افزایش ضخامت مو."
    },
    {
      id: 3,
      name: "ریمل حجم‌دهنده",
      brand: "مکس فاکتور",
      category: "آرایش",
      price: 85000,
      discount: 0,
      stock: 50,
      image: "/images/22.jpg",
      description: "ریمل حجم‌دهنده با ماندگاری بالا."
    },
    {
      id: 4,
      name: "کرم ضد آفتاب SPF50",
      brand: "ویشی",
      category: "مراقبت صورت",
      price: 150000,
      discount: 75,
      stock: 20,
      image: "/images/23.jpg",
      description: "کرم ضد آفتاب با محافظت بالا و مناسب پوست حساس."
    },
    {
      id: 5,
      name: "ماسک مو تغذیه‌کننده",
      brand: "آدرا",
      category: "مراقبت مو",
      price: 110000,
      discount: 0,
      stock: 15,
      image: "/images/24.jpg",
      description: "ماسک مو برای نرمی و درخشندگی."
    },
    {
      id: 6,
      name: "رژ لب مات",
      brand: "مت",
      category: "آرایش",
      price: 70000,
      discount: 10,
      stock: 40,
      image: "/images/25.jpg",
      description: "رژ لب مات با ماندگاری بالا."
    },
  ];

  return (
    <Container>
      <div className="slider-tow">
      <Swiper
      
      slidesPerView={5}   // 👈 تعداد اسلایدهای قابل نمایش همزمان
      spaceBetween={20}   // 👈 فاصله بین اسلایدها (پیکسل)
      navigation={true}   // 👈 فلش‌های قبلی/بعدی
      modules={[Navigation]}
      loop={true}  
      >
  {slidertowpro.map((product) => (
    <SwiperSlide key={product.id}>
      {product.id === 0 ? (
        // اسلاید خالی (می‌تونی استایل بده یا همینجوری بذاری)
        <div className="empty-slide"></div>
      ) : (
        <Link to={`/product/${product.id}`} className="product-link">
          <div className="product-card">
            <img src={product.image} alt={product.name} />
            <h5>{product.name}</h5>
            <p className="desc">{product.description}</p>
            <div className="price-box">
              <span className="price">
                {product.price.toLocaleString()} تومان
              </span>
              {product.discount > 0 && (
                <span className="discount">-{product.discount}%</span>
              )}
            </div>
          </div>
        </Link>
      )}
    </SwiperSlide>
  ))}
</Swiper>

      </div>
    </Container>
  );
}
