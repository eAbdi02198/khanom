import React, { useState, useEffect } from 'react';
import "./Products.css";  // CSS مشترک همه برندها
import useAxiosUrl from "../useAxiosUrl";
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Loreal() {
    const allproducts = useAxiosUrl("http://localhost:3000/products");
    const [buyproducts, setBuyproducts] = useState([]);

    useEffect(() => {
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

    const loralProducts = allproducts.filter(
        p => p.brand && p.brand.toLowerCase() === "لورال"
    );

    return (
        <>
          <Link to="/">
                <img src="/images/header-img.jpeg" alt="Header" className="header-img" />
            </Link>
            <div className="products-page-wrapper">
          
          <div className="container">
              <h2 className="page-title">محصولات لورال</h2>
              <div className="products-grid">
                  {loralProducts.length > 0 ? (
                      loralProducts.map(p => (
                          <ProductCard
                              key={p.id}
                              {...p}
                              funck={() => addtobuybasket(p.id)}
                          />
                      ))
                  ) : (
                      <p>محصولی یافت نشد</p>
                  )}
              </div>
          </div>
      </div>
        <Footer></Footer>
        </>
        
    );
}
