import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Col, Container, Row } from "react-bootstrap";
import { CiSearch } from "react-icons/ci";
import { MdOutlinePerson, MdOutlineShoppingCart } from "react-icons/md";
import axios from "axios";
import "./Ginagen.css";

import TopMenu from "../components/TopMenu";
import ProductCard from "../components/ProductCard";
import useAxiosUrl from "../useAxiosUrl"; // ✅ اضافه شد
import Footer from "../components/Footer";

export default function Ginagen() {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");
  const [buyProducts, setBuyProducts] = useState([]);

  const allproducts = useAxiosUrl("http://localhost:3000/products");

  // گرفتن محصولات خریداری شده
  useEffect(() => {
    axios
      .get("http://localhost:3000/buyproducts")
      .then((res) => setBuyProducts(res.data))
      .catch((err) => {
        console.error("خطا در گرفتن محصولات خرید:", err);
      });
  }, []);

  const addtobuybasket = (id) => {
    const buyedproduct = allproducts.find((p) => p.id === id);
    if (buyedproduct) {
      setBuyProducts([...buyProducts, buyedproduct]); // ✅ اصلاح شد
      axios.post("http://localhost:3000/buyproducts", buyedproduct);
    }
  };

  // تابع هندل کردن سرچ
  const handleSearch = () => {
    if (searchValue.trim() !== "") {
      navigate(`/products/search/${searchValue}`);
    } else {
      alert("لطفا کلمه‌ای برای جستجو وارد کنید");
    }
  };

  // هندل کردن اینتر در سرچ
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  let ginagenproducts = allproducts.filter((p) => {
    return p.brand.includes("ژیناژن");
  });

  return (
    <div className="ginagen-page">
      {/* هدر بالا */}
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>

      {/* نوار بالای سایت */}
      <div className="my-navbar mt-2">
        <Container>
          <Row className="align-items-center justify-content-between">
            {/* سمت راست: لوگو و سرچ */}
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
                  style={{ margin: "0 5px", cursor: "pointer" }}
                  onClick={handleSearch}
                />
                <input
                  type="search"
                  placeholder="جستجو..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
            </Col>

            {/* سمت چپ: آیکون‌ها */}
            <Col md={6} className="d-flex justify-content-end gap-3 icons-left">
              <Link to="/login">
                <MdOutlinePerson className="header-icon" />
              </Link>
              <div style={{ position: "relative" }}>
                <Link to="/cart">
                  <MdOutlineShoppingCart className="header-icon" />
                </Link>
                {buyProducts.length > 0 && (
                  <span className="cart-count">{buyProducts.length}</span>
                )}
              </div>
            </Col>
          </Row>
        </Container>

        {/* منوی بالای سایت */}
        <TopMenu />
      </div>

      {/* نمایش محصولات ژیناژن */}
      <div className="ginagen-container">
        {ginagenproducts.length > 0 ? (
          ginagenproducts.map((p) => (
            <ProductCard
              {...p}
              key={p.id}
              funck={() => addtobuybasket(p.id)} // ✅ اصلاح شد
            />
          ))
        ) : (
          <p>هیچ محصولی از ژیناژن پیدا نشد.</p>
        )}
      </div>
      <Footer></Footer>
    </div>
  );
}
