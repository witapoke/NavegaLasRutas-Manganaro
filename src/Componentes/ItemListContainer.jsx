/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import '../Estilos/ItemListContainer.css'
import { Link } from 'react-router-dom'

export default function ItemListContainer() {
  useEffect(() => {
    fetchProducts()
  }, [])

  const [products, setProducts] = useState([])

  const fetchProducts = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(
          fetch('https://dummyjson.com/products')
            .then((res) => res.json())
            .then((res) => {
              console.log(res.products)
              setProducts(res.products)
            })
        )
      }, 500)
    })
  }

  return (
    <ul className='itemListContainer'>
      {products.map((product) => (
        <Link
          className='linksito'
          to={`/product/${product.title}`}
          key={product.id}
        >
          <li className='listItem'>
            <img src={product.thumbnail} className='productImage' />
            <h3 className='productTitle'>{product.title}</h3>
            <div className='productDetails'>
              <p>${product.price}</p>
              <button className='addToCartBtn'>➕</button>
            </div>
          </li>
        </Link>
      ))}
    </ul>
  )
}
