import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Email() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="w-full bg-[#F4F3EF] py-10">
      <div className="max-w-[1400px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Text */}
        <p
          data-aos="fade-right"
          className="text-lg md:text-xl font-medium text-gray-800"
        >
          Хотите быть в курсе выгодных предложений, акций и новинок?
        </p>

        {/* Input fields and Button */}
        <div
          data-aos="fade-left"
          className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto"
        >
          <input
            type="text"
            placeholder="Имя"
            className="px-4 py-2 w-full md:w-40 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-orange-400 transition required:"
          />
          <input
            type="email"
            placeholder="Email"
            className="px-4 py-2 w-full md:w-56 bg-white border border-gray-200 rounded-md focus:outline-none focus:border-orange-400 transition required:"
          />

          <button className="px-5 py-2 bg-orange-500 hover:bg-orange-600 transition text-white rounded-md font-semibold shadow-md whitespace-nowrap">
            Подписаться
          </button>
        </div>
      </div>
    </div>
  );
}
