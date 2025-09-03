import React, { useEffect ,useState} from 'react';
import "./Kalista.css";
import useAxiosUrl from "../useAxiosUrl";
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

export default function Kalista() {
    const allproducts = useAxiosUrl("http://localhost:3000/products");
     const [buyproducts, setBuyproducts] = useState([]);
     useEffect(()=>{
        axios.get("http://localhost:3000/buyproducts").then((res)=>{
            setBuyproducts(res.data)
        })
     },[])
     const addtobuybasket = (id) => {
        const buyedproduct = allproducts.find(p => p.id === id);
        if (buyedproduct) {
            setBuyproducts(prev => [...prev, buyedproduct]);
            axios.post("http://localhost:3000/buyproducts", buyedproduct);
        }
    };

    // فیلتر برند کالیستا
    let calistabrand = allproducts.filter(p => p.brand === "کالیستا");

    return (

<>
<Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>
<div className='kalista-page'>
            {calistabrand.map(product => (
              <ProductCard key={product.id} {...product}   funck={() => addtobuybasket(product.id)}></ProductCard>
            ))}
        </div>
        <Footer></Footer>
</>

    
    )
}
