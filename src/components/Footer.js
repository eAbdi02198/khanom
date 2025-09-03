import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Footer.css";
import { FaTelegram } from "react-icons/fa6";
import { FaInstagramSquare } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";

export default function Footer() {
  return (
    <footer className="footer">
      <Container>
        <Row className="footer-top">
          <Col md={4}>
            <h5>خدمات مشتریان</h5>
            <ul>
              <li>پرسش‌های متداول</li>
              <li>راهنمای خرید و پرداخت</li>
              <li>رویه‌های ارسال</li>
              <li>شرایط مرجوعی</li>
              <li>خرید کالای شانس</li>
              <li>ارتباط با پشتیبانی</li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>شرکت خانومی</h5>
            <ul>
              <li>تماس با ما</li>
              <li>درباره ما</li>
              <li>فرصت‌های شغلی</li>
              <li>حریم خصوصی</li>
              <li>مجله خانومی</li>
              <li>خانومی بیزینس</li>
              <li>خانومی TV</li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>شبکه‌های اجتماعی</h5>
            <div className="social-media">
              <FaInstagramSquare  size={35}/>
              <FaTelegram size={35} />
              <IoLogoWhatsapp size={35}/>
            </div>
            <p>ما را در شبکه‌های اجتماعی دنبال کنید!</p>
            <p>هفت روز هفته، از ساعت 8 الی 24 پاسخگوی سوالات شما هستیم.</p>
            <p>تلفن: 02191200500</p>
            <p>ستاد ساماندهی پایگاه‌های اینترنتی</p>
            <p>نماد اعتماد الکترونیک</p>
            <p>اتحادیه کشوری کسب و کارهای مجازی</p>
          </Col>
        </Row>

        <Row className="footer-bottom mt-4">
          <Col>
            <p className="text-center">
              کلیه حقوق این سایت متعلق به فروشگاه آنلاین خانومی می باشد.
            </p>
            <div className="images w-100 text-center" >
              <img src="/images/121.png" alt="" className="" />
              <img src="/images/122.png" alt="" className="" />
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
