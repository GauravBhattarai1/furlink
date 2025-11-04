"use client";
import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cartContext";

const productCategories = [
  "All Products",
  "Food",
  "Toys",
  "Grooming",
  "Training",
  "Accessories",
];

const products = [
  {
    id: 1,
    name: "Premium Dog Food",
    category: "Food",
    price: "$30",
    description: "Nutritious and balanced meal for your dog.",
  },
  {
    id: 2,
    name: "Cat Toy Mouse",
    category: "Toys",
    price: "$10",
    description: "Fun and engaging toy for your cat.",
  },
  {
    id: 3,
    name: "Pet Shampoo",
    category: "Grooming",
    price: "$15",
    description: "Gentle shampoo for a shiny coat.",
  },
  {
    id: 4,
    name: "Training Clicker",
    category: "Training",
    price: "$8",
    description: "Effective tool for training your pet.",
  },
  {
    id: 5,
    name: "Dog Collar",
    category: "Accessories",
    price: "$12",
    description: "Comfortable and durable collar for dogs.",
  },
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Products");
  const router = useRouter();
  const { addToCart } = useCart();

  const filteredProducts =
    selectedCategory === "All Products"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product) => {
    addToCart(product);
    router.push("/cart");
  };

  return (

    <div style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
      {/* Global navbar is rendered by layout */}

      {/* Shop Filter Dropdown */}
      <section style={{ marginTop: "50px" }}>
        <label
          htmlFor="category-select"
          style={{ fontWeight: "bold", fontSize: "1.2rem", marginRight: "10px" }}
        >
          Filter by Category:
        </label>
        <select
          id="category-select"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "6px", border: "1px solid #ccc" }}
        >
          {productCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </section>

      {/* Products Grid */}
      <section
        style={{
          marginTop: "30px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.map(({ id, name, price, description }) => (
          <div
            key={id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "20px",
              backgroundColor: "#fff",
              boxShadow: "0 1px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ marginTop: 0 }}>{name}</h3>
            <p style={{ color: "#777" }}>{description}</p>
            <p style={{ fontWeight: "bold", marginTop: "10px" }}>{price}</p>
            <button
              onClick={() => handleAddToCart({ id, name, price })}
              style={{
                marginTop: "15px",
                backgroundColor: "#d8a276",
                border: "none",
                padding: "10px",
                borderRadius: "6px",
                color: "#fff",
                cursor: "pointer",
                width: "100%",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </section>
    </div>
  );
}