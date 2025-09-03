import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./Products.css";
import axios from "axios";

import ProductCard from "../components/ProductCard";
import useAxiosUrl from "../useAxiosUrl";
import Footer from "../components/Footer";

export default function Products() {
  const { name } = useParams();

  // محصولات اصلی
  const allproducts = useAxiosUrl("http://localhost:3000/products");

  // محصولات خریداری‌شده
  const [buyproducts, setBuyproducts] = useState([]);

  // فیلتر محصولات بر اساس سرچ
  let resultproducts = allproducts.filter((p) => {
    const term = name.toLowerCase();
  
    const productName = p.name ? p.name.toLowerCase() : "";
    const productBrand = p.brand ? p.brand.toLowerCase() : "";
    const productCategory = p.category ? p.category.toLowerCase() : "";
  
    return (
      productName.includes(term) ||
      productBrand.includes(term) ||
      productCategory.includes(term)
    );
  });
  
  // افزودن به سبد خرید
  const addtobuybasket = (idid) => {
    let buyedproducts = allproducts.find((p) => p.id === idid);

    if (buyedproducts) {
      setBuyproducts([...buyproducts, buyedproducts]);
      axios.post("http://localhost:3000/buyproducts", buyedproducts);
    }
  };

  return (
    <>
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>

      <div className="products-page">
        <h2 className="products-title">محصولات مرتبط با "{name}"</h2>
        <div className="products-grid">
          {resultproducts.length ? (
            resultproducts.map((p) => (
              <ProductCard
                key={p.id}
                {...p}
                funck={() => addtobuybasket(p.id)}
              />
            ))
          ) : (
            <p className="no-result">محصولی یافت نشد</p>
          )}
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}
