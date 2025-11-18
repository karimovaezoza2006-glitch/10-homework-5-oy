import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Rasmlar PNG formatda
import gazeboPng from "../assets/img/gazebo1.png";
import bathPng from "../assets/img/bath.png";
import kidsPng from "../assets/img/kids.png";
import pergolaPng from "../assets/img/pergola.png";
import brandsPng from "../assets/img/star.png";
import housePng from "../assets/img/house.png";

const categories = [
  {
    title: "Беседки",
    img: gazeboPng,
    sub: [
      "Подкатегория 1",
      "Подкатегория 2",
      "Подкатегория 3",
      "Подкатегория 4",
      "Подкатегория 5",
      "Подкатегория 6",
    ],
  },
  {
    title: "Бани",
    img: bathPng,
    sub: ["Подкатегория 1", "Подкатегория 2", "..."],
  },
  {
    title: "Детские площадки",
    img: kidsPng,
    sub: [
      "Подкатегория 1",
      "Подкатегория 2",
      "Подкатегория 3",
      "Подкатегория 4",
      "Подкатегория 5",
    ],
  },
  {
    title: "Перголы",
    img: pergolaPng,
    sub: ["Подкатегория 1", "Подкатегория 2", "..."],
  },
  {
    title: "Бренды",
    img: brandsPng,
    sub: ["Подкатегория 1", "Подкатегория 2", "..."],
  },
  {
    title: "Дома",
    img: housePng,
    sub: ["Подкатегория 1", "Подкатегория 2", "Подкатегория 3", "Подкатегория 4"],
  },
];

const Kategoriya = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="w-full bg-white pt-10 pb-20 px-4">
      <div className="max-w-[1500px] mx-auto md:px-10">
        <h2 className="text-3xl font-bold mb-10">Категория</h2>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6" data-aos="fade-up">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-yellow-50 rounded-xl p-6 shadow-sm hover:shadow-md transition flex items-center justify-between"
            >
              <div>
                <h3 className="text-xl font-semibold">{cat.title}</h3>
                <ul className="text-gray-600 mt-2 space-y-1 text-sm">
                  {cat.sub.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <img
                src={cat.img}
                alt={cat.title}
                className="w-40 h-auto object-contain ml-4"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Kategoriya;