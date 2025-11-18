import React, { useEffect, useRef } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const reviews = [
  {
    name: "Алексей С.А.",
    date: "28 июня 2021",
    rating: 5,
    text: `«Цена хорошая, все соответствует ожиданиям. Подбирал перголу для своего участка. Также мне хотелось бы отметить вежливость работников компании, все подробно рассказали. Я считаю этот магазин отличным. И наверняка буду покупать снова или советовать коллегам.»`,
  },
  {
    name: "Алексей С.А.",
    date: "28 июня 2021",
    rating: 5,
    text: `«Цена хорошая, все соответствует ожиданиям. Подбирал перголу для своего участка. Также мне хотелось бы отметить вежливость работников компании, все подробно рассказали. Я считаю этот магазин отличным. И наверняка буду покупать снова или советовать коллегам.»`,
  },
  {
    name: "Алексей С.А.",
    date: "28 июня 2021",
    rating: 5,
    text: `«Цена хорошая, все соответствует ожиданиям. Подбирал перголу для своего участка. Также мне хотелось бы отметить вежливость работников компании, все подробно рассказали. Я считаю этот магазин отличным. И наверняка буду покупать снова или советовать коллегам.»`,
  },
];

export default function Reviews() {
  const containerRef = useRef(null);

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const scrollByWidth = (dir = 1) => {
    const el = containerRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]");
    const gap = 24; // matches Tailwind gap-6 (1.5rem = 24px)
    const cardWidth = card ? card.offsetWidth + gap : el.offsetWidth;
    el.scrollBy({ left: cardWidth * dir, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-[#f6f5f0] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-semibold mb-8">Отзывы наших клиентов</h2>

        {/* carousel area */}
        <div className="relative">
          {/* Left arrow */}
          <button
            aria-label="prev"
            onClick={() => scrollByWidth(-1)}
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md absolute left-0 top-1/2 -translate-y-1/2 z-20"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18L9 12L15 6" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Right arrow */}
          <button
            aria-label="next"
            onClick={() => scrollByWidth(1)}
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md absolute right-0 top-1/2 -translate-y-1/2 z-20"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18L15 12L9 6" stroke="#333" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* cards container - horizontal scroll on small screens, grid on md+ */}
          <div
            ref={containerRef}
            className="md:grid md:grid-cols-3 md:gap-6 flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory md:overflow-visible"
          >
            {reviews.map((r, i) => (
              <article
                key={i}
                data-card
                data-aos="fade-up"
                className="bg-white rounded-2xl shadow-sm border p-5 min-w-[85%] md:min-w-0 md:relative md:flex-1 snap-center"
                style={{ borderColor: "rgba(0,0,0,0.04)" }}
              >
                <header className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-sm">{r.name}</h3>
                    <p className="text-xs text-gray-500">{r.date}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: r.rating }).map((_, k) => (
                        <svg key={k} width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.62L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" fill="#F6B331" />
                        </svg>
                      ))}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">Общая оценка: (4.8)</div>
                  </div>
                </header>

                <p className="text-sm text-gray-700 leading-relaxed mb-3 line-clamp-6">{r.text}</p>

                <div className="flex items-center justify-between">
                  <button className="text-orange-500 text-sm hover:underline">Читать полностью</button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* CTA button centered */}
        <div className="flex justify-center mt-8">
          <button className="bg-orange-500 text-white py-2 px-6 rounded-lg hover:bg-orange-600 transition">Открыть все отзывы</button>
        </div>
      </div>
    </section>
  );
}
