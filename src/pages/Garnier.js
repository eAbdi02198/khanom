import React, { useState, useEffect } from 'react';
import "./Garnier.css";
import useAxiosUrl from "../useAxiosUrl";
import { Link } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

export default function Garnier() {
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

    const garnierproducts = allproducts.filter(p => p.brand && p.brand.toLowerCase() === "گارنیر");

    return (


        <>
           <Link to="/">
                <img src="/images/header-img.jpeg" alt="Header" className="header-img" />
            </Link>
            <div className="garnier-page-wrapper">
         
         <div className="container">
             <h2 className="page-title">محصولات گارنیر</h2>
             <div className="products-grid">
                 {garnierproducts.length > 0 ? (
                     garnierproducts.map(item => (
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

