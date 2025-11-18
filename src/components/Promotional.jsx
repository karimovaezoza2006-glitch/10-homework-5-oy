import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Mahsulot rasmi
import gazeboImg from "../assets/img/gazebo.png"; 

// Tabs
const tabs = ["Беседки", "Бани", "Площадки", "Дома", "Перголы", "Бренды"];

const productList = [
  {
    id: 1,
    title: "Long product name likely in two rows",
    size: "12.3 x 14.6 x 4.3 m",
    area: "33 m²",
    capacity: "15 people",
    warranty: "10 years",
    price: "5 023 900 ₽",
    oldPrice: "6 127 500 ₽",
    img: gazeboImg,
  },
];

while (productList.length < 5) {
  productList.push({ ...productList[0], id: productList.length + 1 });
}

const Promotional = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="w-full bg-white pt-10 pb-20 px-4 md:px-10">
    
      <h2 className="text-3xl font-bold mb-6 tracking-wide">
         Акционные модели
      </h2>

      {/* 🔥 TABS */}
      <div
        className="flex flex-wrap gap-6 border-b pb-4 mb-10"
        data-aos="fade-up"
      >
        {tabs.map((tab, i) => (
          <button
            key={i}
            className="text-gray-600 hover:text-black font-medium text-lg transition"
          >
            {tab}
          </button>
        ))}
      </div>

      {/*  CARDS */}
      <div  className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 py-5" data-aos="fade-up"
      >
        {productList.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow rounded-lg overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={p.img}
              alt="Product"
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              <p className="text-sm text-gray-500">
                SKU: 000000{p.id}
              </p>

              <h3 className="text-md font-semibold mt-2 h-12 overflow-hidden leading-tight">
                {p.title}
              </h3>

              <ul className="text-sm text-gray-600 mt-3 space-y-1">
                <li>📏 Size: {p.size}</li>
                <li>📐 Area: {p.area}</li>
                <li>👥 Capacity: {p.capacity}</li>
                <li>🛡 Warranty: {p.warranty}</li>
              </ul>

              <div className="mt-4">
                <p className="line-through text-gray-400 text-sm">
                  {p.oldPrice}
                </p>
                <p className="text-red-600 text-xl font-bold">
                  {p.price}
                </p>
              </div>

              <button className="w-full mt-3 bg-yellow-400 py-2 rounded-md font-medium hover:bg-yellow-500 transition">
                Buy now
              </button>
            </div>
          </div>
        ))}
      </div>
        <div
        className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
        data-aos="fade-up"
      >
        {productList.map((p) => (
          <div
            key={p.id}
            className="bg-white shadow rounded-lg overflow-hidden hover:shadow-xl transition"
          >
            <img
              src={p.img}
              alt="Product"
              className="w-full h-52 object-cover"
            />

            <div className="p-4">
              <p className="text-sm text-gray-500">
                SKU: 000000{p.id}
              </p>

              <h3 className="text-md font-semibold mt-2 h-12 overflow-hidden leading-tight">
                {p.title}
              </h3>

              <ul className="text-sm text-gray-600 mt-3 space-y-1">
                <li>📏 Size: {p.size}</li>
                <li>📐 Area: {p.area}</li>
                <li>👥 Capacity: {p.capacity}</li>
                <li>🛡 Warranty: {p.warranty}</li>
              </ul>

              <div className="mt-4">
                <p className="line-through text-gray-400 text-sm">
                  {p.oldPrice}
                </p>
                <p className="text-red-600 text-xl font-bold">
                  {p.price}
                </p>
              </div>

              <button className="w-full mt-3 bg-yellow-400 py-2 rounded-md font-medium hover:bg-yellow-500 transition">
                Buy now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    
    
  );
};

export default Promotional;
