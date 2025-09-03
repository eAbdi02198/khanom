import React from 'react'

export default function ProductCard({id,name,brand,category,price,discount,stock,description,image,funck}) {
  return (
    <div  className="product-card">
             <img src={image} alt={name} className="product-img" />
             <h3 className="product-name">{name}</h3>
             <p className="product-price">{price} تومان</p>
             <p className='product-brand'>{brand}</p>
             <button className="buy-btn" onClick={funck}>افزودن به سبد خرید</button>
           </div>
  )
}
