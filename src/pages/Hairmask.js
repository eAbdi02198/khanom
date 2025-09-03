import React from "react";
import "./Hairmask.css";
import { Link } from "react-router-dom";

export default function Hairmask() {
  return (
    <>
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>
      <div className="hairmask-page">
        <img src="/images/55.jpg" alt="" className="" />
        <img src="/images/56.jpg" alt="" className="" />
        <img src="/images/57.webp" alt="" className="" />
        <img src="/images/58.jpg" alt="" className="" />
      </div>
    </>
  );
}
