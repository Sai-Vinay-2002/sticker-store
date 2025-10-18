import React from "react";
import Price from "./Price";
import { Link } from "react-router-dom";
import { useCart } from "../store/cart-content";
export default function ProductCard({ product }) {

  const {addToCart}=useCart();
  return (
    <div
      className="w-60 rounded-md mx-auto border border-gray-300 shadow-md overflow-hidden flex flex-col bg-white hover:shadow-lg transition"
    >
      
      <Link 
      to={`/product/${product.productId}`}
      state={{ product }}
      className="relative w-full h-60 border-b border-gray-300">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
        />
      </Link>
     
      <div className="relative p-2 flex flex-col font-primary">
      
        <h2 className="text-lg font-semibold text-primary mb-1">
          {product.name}
        </h2>
       
        <p className="text-sm text-gray-600 mb-3">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <div className="bg-lighter text-primary font-medium text-xs py-1 px-3 rounded-tl-md">
            <Price currency="$" price={product.price} />
          </div>
          <button
            className="bg-primary text-white font-medium text-sm py-2 px-4 rounded-md hover:cursor-pointer"
            onClick={() => addToCart(product, 1)}
          >
            Add to Cart
          </button>
        </div>
      </div>  
    </div>
  );
}