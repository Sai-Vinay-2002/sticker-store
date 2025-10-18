import { useLocation } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { useCart } from "../store/cart-content";

export default function ProductDetail() {
  const location = useLocation();
  const product = location.state?.product;
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const {addToCart}=useCart();

   const handleAddToCart = () => {
    if (quantity < 1) return;
    addToCart(product, quantity);
  };

  
  if (!product) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center p-4 bg-normalbg font-primary">
        <h1 className="text-2xl font-bold text-primary">Product not found</h1>
        <p className="text-gray-600 mt-2">
          Please go back and select a product again.
        </p>
        <Link
          to="/home"
          className="mt-6 py-2 px-5 text-lg rounded-md transition bg-primary hover:bg-dark font-semibold text-white"
        >
          &larr; Back to Products
        </Link>
      </div>
    );
  }

  const handleViewCart = () => navigate("/cart");

  return (
    <div className="flex-grow flex items-center justify-center p-4 font-primary bg-normalbg">
      {/* Main content card */}
      <div className="max-w-4xl w-full mx-auto flex flex-col md:flex-row md:space-x-6 items-center bg-white p-6 rounded-lg shadow-lg">
        
        {/* Product Image */}
        <div className="w-full md:w-1/3">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-auto object-contain rounded-md"
          />
        </div>

        {/* Product Details */}
        <div className="w-full md:w-2/3 flex flex-col space-y-4 mt-6 md:mt-0">
          <Link
            to="/home"
            className="inline-flex items-center text-sm text-primary font-medium hover:text-dark"
          >
            &larr; Back To All Products
          </Link>

          <div>
            <h1 className="text-2xl font-bold text-primary mb-2">
              {product.name}
            </h1>
            <p className="text-base text-gray-700 mb-3">
              {product.description}
            </p>
            <div className="text-xl font-bold text-primary">
              ${product.price}
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            {/* Quantity Input */}
            <div className="flex items-center space-x-3">
              <label htmlFor="quantity" className="font-semibold text-primary">
                Qty:
              </label>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                className="w-20 px-2 py-1 border rounded-md focus:ring-2 focus:ring-primary focus:outline-none text-gray-900"
              />
            </div>

            {/* Buttons */}
            <div onClick={handleAddToCart}
            className="flex flex-col sm:flex-row sm:space-x-4 space-y-3 sm:space-y-0">
                 <button className="w-full px-4 py-2 bg-primary text-white rounded-md font-semibold hover:bg-dark transition">
                    Add to Cart
                 </button>

                 <button
                    onClick={handleViewCart}
                    className="w-full px-4 py-2 bg-gray-200 text-primary rounded-md font-semibold hover:bg-gray-300 transition"
                 >
                    View Cart
                 </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

