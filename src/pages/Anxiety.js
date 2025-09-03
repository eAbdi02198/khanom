import React from 'react'
import "./Anxiety.css"
import  { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Col, Container, Row } from "react-bootstrap";
import { CiSearch } from "react-icons/ci";
import { MdOutlinePerson, MdOutlineShoppingCart } from "react-icons/md";
import axios from "axios";
import Header from '../components/Header';
import TopMenu from "../components/TopMenu";
import Footer from '../components/Footer';
export default function Anxiety() {
    const navigate = useNavigate();
    const [searchresult, setSearchresult] = useState("");
    const [buyproducts, setBuyproducts] = useState([]);
  
    useEffect(() => {
      axios.get("http://localhost:3000/buyproducts")
        .then(res => setBuyproducts(res.data))
        .catch(err => console.log(err));
    }, []);
  
    const searchClickHandler = () => {
      if (searchresult.trim() !== "") {
        navigate(`/products/search/${searchresult}`);
      }
    };
  
    const searchOnKeyDownHandler = (e) => {
      if (e.key === "Enter" && searchresult.trim() !== "") {
        navigate(`/products/search/${searchresult}`);
      }
    };
  return (
  
<>
  <div className="header-container">
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>

      <div className="my-navbar mt-2">
        <Container>
          <Row className="align-items-center justify-content-between">
            <Col md={6} className="d-flex align-items-center gap-3">
              <div className="my-navbar-img">
                <Link to="/">
                  <img
                    src="https://assets.khanoumi.com/4.114.0.0/_toad/images/brand/logo.svg?v=1.1"
                    alt="Logo"
                  />
                </Link>
              </div>
              <div className="my-navbar-search">
                <CiSearch
                  className="search-icon"
                  size="30px"
                  style={{ margin: "0 5px" }}
                  onClick={searchClickHandler}
                />
                <input
                  type="search"
                  placeholder="جست و جو"
                  onChange={(e) => setSearchresult(e.target.value)}
                  onKeyDown={searchOnKeyDownHandler}
                />
              </div>
            </Col>

            <Col md={6} className="d-flex justify-content-end gap-3 icons-left">
            <Link to="/login"><MdOutlinePerson className="header-icon" /></Link>
              <div style={{position:"relative"}}>
               <Link to="/cart"><MdOutlineShoppingCart className="header-icon" /></Link>
                {buyproducts.length > 0 && (
                  <span className="cart-count">{buyproducts.length}</span>
                )}
              </div>
            </Col>
          </Row>

      
        </Container>
        <TopMenu></TopMenu>
      </div>
    </div>


<div className='anxiety-page'>
      <img src="/images/14.jpeg" alt="" className="anxiety-img" />
      </div>
      <Footer></Footer>
</>
  )
}
