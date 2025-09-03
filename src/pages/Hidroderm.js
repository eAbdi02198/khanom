import React from "react";
import "./Hidroderm.css";
import { Link } from "react-router-dom";
import Footer from "../components/Footer";
export default function Hidroderm() {
  return (
    <>
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>
      <div className="hidroderm-page">
        <img src="/images/70.jpg" alt="" className="" />
        <img src="/images/71.jpg" alt="" className="" />
        <img src="/images/74.jpg" alt="" className="" />
        <img src="/images/75.jpg" alt="" className="" />
      
      </div>
    
    </>
  );
}
