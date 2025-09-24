"use client";
import React, { useState } from "react";

export default function DishesPage() {
  const allDishes = [
    {
      name: "Biryani",
      desc: "Spicy rice dish with meat, famous across Karachi and Lahore.",
      img: "https://cdn.pixabay.com/photo/2017/12/09/08/18/biryani-300x200.jpg",
      detail: "Biryani is layered rice cooked with saffron, spices, and chicken or beef. A must-have in Pakistani weddings!",
    },
    {
      name: "Nihari",
      desc: "Slow-cooked beef stew, a traditional breakfast.",
      img: "https://cdn.pixabay.com/photo/2020/07/06/17/44/nihari-300x200.jpg",
      detail: "Nihari originated in Delhi but became Pakistan's national breakfast dish, slow-cooked overnight for rich flavor.",
    },
    {
      name: "Chapli Kebab",
      desc: "Spicy minced kebabs, popular in KPK.",
      img: "https://cdn.pixabay.com/photo/2019/06/25/08/30/kebab-300x200.jpg",
      detail: "Chapli Kebabs are fried minced meat patties mixed with onions, green chilies, and spices, eaten with naan.",
    },
  ];

  const [search, setSearch] = useState("");
  const [selectedDish, setSelectedDish] = useState<any>(null);

  const filtered = allDishes.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-10 bg-gradient-to-b from-green-50 to-white min-h-screen">
      <h1 className="text-4xl font-extrabold text-center text-green-900 mb-6">
        🍛 Explore Dishes
      </h1>

      {/* Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Search dish..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/2 p-3 border rounded-xl shadow-md"
        />
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {filtered.map((dish, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:scale-105 transition cursor-pointer"
            onClick={() => setSelectedDish(dish)}
          >
            <img src={dish.img} alt={dish.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-green-800">{dish.name}</h2>
              <p className="text-gray-600">{dish.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedDish && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-lg w-full relative">
            <button
              className="absolute top-2 right-3 text-xl"
              onClick={() => setSelectedDish(null)}
            >
              ❌
            </button>
            <img
              src={selectedDish.img}
              alt={selectedDish.name}
              className="w-full h-56 object-cover rounded-lg mb-4"
            />
            <h2 className="text-2xl font-bold text-green-700">{selectedDish.name}</h2>
            <p className="text-gray-700 mt-2">{selectedDish.detail}</p>
          </div>
        </div>
      )}
    </div>
  );
}
