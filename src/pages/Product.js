import React, { useEffect, useState } from 'react'
import "./Product.css"
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import useAxiosUrl from '../useAxiosUrl'
import Footer from '../components/Footer'

export default function Product() {
  let { id } = useParams()
  const allproducts = useAxiosUrl("http://localhost:3000/products");
  let [product, setProduct] = useState(null)
  const [buyProducts, setBuyProducts] = useState([]);

  // گرفتن اطلاعات یک محصول
  useEffect(() => {
    axios.get(`http://localhost:3000/products/${id}`).then((res) => {
      setProduct(res.data)
    })
  }, [id])

  // گرفتن محصولات سبد خرید
  useEffect(() => {
    axios.get("http://localhost:3000/buyproducts").then((res) => {
      setBuyProducts(res.data)
    })
  }, [])

  if (!product) return <h2 className="loading">در حال بارگذاری...</h2>

  // افزودن محصول به سبد خرید
  const addtobuybasket = (idid) => {
    let thisproduct = allproducts.find(p => p.id == idid)
    if (!thisproduct) return;

    let exist = buyProducts.find(p => p.id == idid)
    if (exist) {
      alert("این محصول قبلا به سبد خرید اضافه شده ❗")
    } else {
      axios.post("http://localhost:3000/buyproducts", thisproduct)
        .then(() => {
          setBuyProducts([...buyProducts, thisproduct])
          alert("محصول به سبد خرید اضافه شد ✅")
        })
    }
  }

  return (
    <>
      <Link to="/">
        <img
          src="/images/header-img.jpeg"
          alt="Header"
          className="header-img"
        />
      </Link>

      <div className="product-page">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="brand">برند: {product.brand}</p>
          <p className="category">دسته‌بندی: {product.category}</p>
          <p className="desc">{product.description}</p>

          <div className="price-box">
            <span className="price">{product.price.toLocaleString()} تومان</span>
            {product.discount > 0 && (
              <span className="discount">تخفیف: {product.discount}%</span>
            )}
          </div>

          <button
            className="add-to-cart"
            onClick={() => { addtobuybasket(product.id) }}
          >
            افزودن به سبد خرید 🛒
          </button>
        </div>
      </div>
      <Footer></Footer>
    </>
  )
}
