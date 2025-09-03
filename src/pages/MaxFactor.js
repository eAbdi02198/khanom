import React, { useState, useEffect } from 'react';
import "./Products.css";  // CSS مشترک برای همه برندها
import useAxiosUrl from "../useAxiosUrl";
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

export default function MaxFactor() {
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

    const maxfactorProducts = allproducts.filter(
        p => p.brand && p.brand.toLowerCase() === "مکس فاکتور"
    );

    return (
        <>
        
        <Link to="/">
                <img src="/images/header-img.jpeg" alt="Header" className="header-img" />
            </Link>
            <div className="products-page-wrapper">
        
        <div className="container">
            <h2 className="page-title">محصولات مکس فاکتور</h2>
            <div className="products-grid">
                {maxfactorProducts.length > 0 ? (
                    maxfactorProducts.map(item => (
                        <ProductCard 
                            {...item} 
                            key={item.id} 
                            funck={() => addtobuybasket(item.id)} 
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
