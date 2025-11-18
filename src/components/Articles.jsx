import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Placeholder yoki sizning real PNG rasmlaringiz
import placeholder from "../assets/img/placeholder.png";
import placeholder1 from "../assets/img/placeholder1.png";


const articles = [
  {
    title: "Как выбрать беседку для дачи",
    date: "19 сентября 2021",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare felis faucibus turpis justo, ipsum sed sit.",
    img: placeholder1,
  },
  {
    title: "Как выбрать беседку для дачи",
    date: "19 сентября 2021",
    text: "Дружная команда инженеров, наладчиков и мастеров высокого класса с большим вниманием и любовью относится к своей работе.",
    img: placeholder,
  },
  {
    title: "Как выбрать беседку для дачи",
    date: "19 сентября 2021",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis sit vitae vitae vitae, sed tellus.",
    img: placeholder,
  },
  {
    title: "Как выбрать беседку для дачи",
    date: "19 сентября 2021",
    text: "Дружная команда инженеров, наладчиков и мастеров высокого класса с большим вниманием и любовью относится к своей работе.",
    img: placeholder1,
  },
  {
    title: "Как выбрать беседку для дачи",
    date: "19 сентября 2021",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ornare felis faucibus turpis justo.",
    img: placeholder1,
  },
  {
    title: "Как выбрать беседку для дачи",
    date: "19 сентября 2021",
    text: "Дружная команда инженеров, наладчиков и мастеров высокого класса.",
    img: placeholder,
  },
];

const Articles = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className="w-full bg-white pt-10 pb-20 px-4 md:px-10" data-aos="fade-up">
      <h2 className="text-3xl font-bold mb-10">Статьи, новости и обзоры</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Column 1 */}
        <div className="flex flex-col gap-12">
          {articles.slice(0, 2).map((a, i) => (
            <ArticleCard key={i} {...a} />
          ))}
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-12">
          {articles.slice(2, 4).map((a, i) => (
            <ArticleCard key={i} {...a} />
          ))}
        </div>

        {/* Column 3 */}
        <div className="flex flex-col gap-12">
          {articles.slice(4, 6).map((a, i) => (
            <ArticleCard key={i} {...a} />
          ))}
        </div>

      </div>
    </div>
  );
};

const ArticleCard = ({ img, title, date, text }) => (
  <div className="flex flex-col">
    {/* IMAGE */}
    <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden">
      <img src={img} alt={title} className="w-full h-full object-cover" />
    </div>

    {/* CONTENT */}
    <h3 className="text-orange-600 text-lg font-semibold mt-4">{title}</h3>
    <p className="text-gray-500 text-sm">{date}</p>

    <p className="text-gray-600 text-sm mt-2 leading-snug">
      {text}
    </p>

    <button className="text-orange-600 text-sm mt-3 hover:underline">
      Читать далее 
    </button>
  </div>
);

export default Articles;  