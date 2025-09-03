import React from "react";
import "./Mokammel.css";
import { Link } from "react-router-dom";
export default function Mokammel() {
  return (
    <>
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>

      <div className="mokammel-page">
        <div className="mokammel-page-container">
          <img src="/images/90.jpg" alt="" className="" />
          <img src="/images/91.jpg" alt="" className="" />
          <img src="/images/92.webp" alt="" className="" />
          <img src="/images/93.jpg" alt="" className="" />
        </div>
      </div>
      
    </>
  );
}
