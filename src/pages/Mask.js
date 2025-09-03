import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Products.css";   // همون استایل عمومی محصولات
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "./Mask.css"
import Footer from "../components/Footer";
export default function Mask() {
  const [allproducts, setAllproducts] = useState([]);
  const [buyproducts, setBuyproducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/products")
      .then(res => setAllproducts(res.data));

    axios.get("http://localhost:3000/buyproducts")
      .then(res => setBuyproducts(res.data));
  }, []);

  const addtobuybasket = (id) => {
    const buyedproduct = allproducts.find(p => p.id === id);
    if (buyedproduct) {
      setBuyproducts(prev => [...prev, buyedproduct]);
      axios.post("http://localhost:3000/buyproducts", buyedproduct);
    }
  };

  if (!allproducts.length) return <p>در حال بارگذاری...</p>;

  // فقط محصولاتی که توی اسمشون "ماسک" هست
  let maskProducts = allproducts.filter(p => p.name.includes("ماسک"));

  return (
    <>
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>
      <div className="products-page-wrapper">
        <h2 className="page-title">محصولات ماسک</h2>
        <div className="products-grid">
          {maskProducts.length > 0 ? (
            maskProducts.map(p => (
              <ProductCard
                key={p.id}
                {...p}
                funck={() => addtobuybasket(p.id)}
              />
            ))
          ) : (
            <p>هیچ ماسکی موجود نیست</p>
          )}
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}
