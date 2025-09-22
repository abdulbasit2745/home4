"use client";
import React from "react";
import Image from "next/image";

const EcommercePage = () => {
  return (
    <div className="bg-gradient-to-b from-pink-50 to-white min-h-screen font-sans">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-r from-pink-500 to-red-500 text-white">
        <h1 className="text-5xl font-extrabold mb-4">Shop the Latest Trends 👗</h1>
        <p className="text-xl mb-6">Exclusive collections with unbeatable discounts</p>
        <button className="bg-white text-pink-600 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-gray-100">
          Start Shopping
        </button>
      </section>

      {/* Product Highlights */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 p-10">
        {[
          { src: "/www.jpeg", title: "Women’s Wear" },
          { src: "/www.jpeg", title: "Men’s Fashion" },
          { src: "/www.jpeg", title: "Accessories" },
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition">
            <Image src="/tr.jpg" alt={item.title} width={500} height={350} className="w-full h-64 object-cover" />
            <div className="p-4 text-center font-semibold">{item.title}</div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default EcommercePage;