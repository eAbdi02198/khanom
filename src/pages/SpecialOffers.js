import React, { useEffect, useState } from 'react';
import "./Products.css"; // CSS مشترک همه صفحات محصولات
import useAxiosUrl from "../useAxiosUrl";
import ProductCard from "../components/ProductCard";
import { Link } from 'react-router-dom';
import axios from 'axios';
import Footer from '../components/Footer';

export default function SpecialOffers() {
  const allproducts = useAxiosUrl("http://localhost:3000/products");
  const [buyproducts, setBuyproducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/buyproducts").then(res => {
        setBuyproducts(res.data);
    });
  }, []);

  const addtobuybasket = (id) => {
    const buyedproduct = allproducts.find(p => p.id === id);
    if (buyedproduct) {
      setBuyproducts(prev => [...prev, buyedproduct]);
      axios.post("http://localhost:3000/buyproducts", buyedproduct);
    }
  };

  const specialoffers = allproducts.filter(p => p.discount > 40);

  return (

<>

<Link to="/">
        <img src="/images/header-img.jpeg" alt="Header" className="header-img" />
      </Link>

      <div className="products-page-wrapper">
   
   <div className="container">
     <h2 className="page-title">محصولات تخفیف دار بالای 40٪</h2>
     <div className="products-grid">
       {specialoffers.length > 0 ? (
         specialoffers.map(p => (
           <ProductCard
             key={p.id}
             {...p}
             funck={() => addtobuybasket(p.id)}
           />
         ))
       ) : (
         <p>محصول تخفیف‌دار یافت نشد</p>
       )}
     </div>
   </div>
 </div>
<Footer></Footer>
</>


   
  );
}
