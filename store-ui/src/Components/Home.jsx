import React from "react";
import PageHeading from "./PageHeading";
import ProductListing from "./ProductListing";
import { useState, useEffect } from "react";
import apiClient from "../api/apiClient";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const response = await apiClient.get("/products");
    setProducts(response.data);
  };

  return (
    
    <div className="max-w-5xl mx-auto px-4 py-6">
      <PageHeading title={"Awesome Stickers"}>
        Add personality to your surroundings with our stylish and creative
        sticker designs.
      </PageHeading>
      <ProductListing products={products} />
    </div>
  );
}