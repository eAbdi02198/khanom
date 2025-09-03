import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { MdOutlinePerson, MdOutlineShoppingCart } from "react-icons/md";
import axios from "axios";

import TopMenu from "../components/TopMenu";
import "./Cart.css";
import Footer from "../components/Footer";

export default function Cart() {
       const [allproducts, setAllproducts] = useState([]);
       useEffect(() => {
        axios.get("http://localhost:3000/products")
          .then((res) => setAllproducts(res.data))
          .catch((err) => console.log(err));
      }, []);
      
  const [buyproducts, setBuyproducts] = useState([]);
  const [searchresult, setSearchresult] = useState("");
  const navigate = useNavigate();

  // گرفتن محصولات خریداری شده از سرور
  useEffect(() => {
    axios
      .get("http://localhost:3000/buyproducts")
      .then((res) => setBuyproducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // جستجو با کلیک روی آیکون
  const searchClickHandler = () => {
    if (searchresult.trim() !== "") {
      navigate(`/products/search/${searchresult}`);
    }
  };

  // جستجو با Enter
  const searchOnKeyDownHandler = (e) => {
    if (e.key === "Enter" && searchresult.trim() !== "") {
      navigate(`/products/search/${searchresult}`);
    }
  };

  // حذف محصول از سبد خرید
  const deletproduct = (idid) => {
    axios
      .delete(`http://localhost:3000/buyproducts/${idid}`)
      .then(() => {
        let newbuyproducts = buyproducts.filter(p => p.id !== idid);
        setBuyproducts(newbuyproducts);
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="cart-page">
      {/* ناوبار */}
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
              <MdOutlinePerson className="header-icon" />
              <div style={{ position: "relative" }}>
                <Link to="/cart">
                  <MdOutlineShoppingCart className="header-icon" />
                </Link>
                {buyproducts.length > 0 && (
                  <span className="cart-count">{buyproducts.length}</span>
                )}
              </div>
            </Col>
          </Row>
        </Container>
        <TopMenu />
      </div>

      {/* محتوای سبد خرید */}
      <div className="cart-container">
        {buyproducts.length === 0 ? (
          <p className="empty-cart">سبد خرید شما خالی است</p>
        ) : (
          <div className="cart-items">
            {buyproducts.map((p) => (
              <div key={p.id} className="cart-item">
                <img src={p.image} alt={p.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h5>{p.name}</h5>
                  <p>{p.price} تومان</p>
                </div>
                <button className="remove-btn" onClick={() => deletproduct(p.id)}>
                  حذف
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer></Footer>
    </div>
  );
}
