import React, { useState, useEffect } from 'react';
import axios from 'axios';
import "./Products.css";   // همون استایل مشترک که قبلاً دادیم
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import "./Cream.css"
import Footer from '../components/Footer';

export default function Cream() {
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

    // فیلتر فقط محصولاتی که توی اسم‌شون "کرم" هست
    const creamProducts = allproducts.filter(p => p.name.includes("کرم"));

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
                <h2 className="page-title">محصولات کرم</h2>
                <div className="products-grid">
                    {creamProducts.length > 0 ? (
                        creamProducts.map(p => (
                            <ProductCard
                                {...p}
                                key={p.id}
                                funck={() => addtobuybasket(p.id)}
                            />
                        ))
                    ) : (
                        <p>این محصول موجود نیست</p>
                    )}
                </div>
            </div>
            <Footer></Footer>
        </>
    );
}
