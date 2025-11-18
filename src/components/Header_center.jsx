import React, { useEffect } from "react";
import AOS from "aos";

import price from "../assets/img/arrow-down.svg";
import delivery from "../assets/img/arrow-down.svg";
import guarantee from "../assets/img/arrow-down.svg";
import products from "../assets/img/arrow-down.svg";
import clock from "../assets/img/clock.svg";
import mail from "../assets/img/mail.svg";

const Header_center = () => {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  return (
    <header className="w-full bg-[#faf7f2] py-3 shadow-sm sticky top-0 z-40 backdrop-blur-md">
      <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between gap-4">

        {/* LEFT: Logo */}
        <div className="flex items-center gap-2 " data-aos="fade-right">
          <div className="w-4 h-4 bg-[#f27234] rounded"></div>
          <div className="w-4 h-4 bg-[#56321d] rounded"></div>
          <div className="w-4 h-4 bg-[#ffd332] rounded"></div>
          <span className="text-sm text-gray-700 whitespace-nowrap ml-2">
            Логотип вашего магазина
          </span>
        </div>

        {/* CENTER: info + search */}
        <div className="flex-1 flex flex-col items-center mx-4 min-w-0" data-aos="fade-up">
          {/* Top info icons */}
          <div
            className="hidden sm:flex items-center gap-6 text-gray-700 text-sm mb-2"
            data-aos="zoom-in"
          >
            <Info icon={price} text="Лучшие цены" />
            <Info icon={delivery} text="Бесплатная доставка" />
            <Info icon={guarantee} text="Гарантия от 3х лет" />
            <Info icon={products} text="Более 1 000 товаров" />
          </div>

          {/* Search */}
          <div className="w-full flex justify-center">
            <div className="w-full max-w-[620px] md:max-w-[720px] lg:max-w-[560px]">
              <div className="flex items-center">
                <input
                  type="text"
                  placeholder="Поиск по каталогу..."
                  className="w-full px-4 py-2 rounded-l-full border border-gray-200 focus:ring-2 focus:ring-yellow-400 outline-none text-sm"
                />
                <button className="px-5 py-2 bg-yellow-400 text-black font-medium rounded-r-full hover:bg-yellow-500 transition text-sm">
                  Найти
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: contacts */}
        <div className="flex items-center gap-4" data-aos="fade-left">
          <div className="hidden xl:flex flex-col items-end text-sm text-gray-700">
            <div className="flex items-center gap-2 text-xs text-gray-600">
              <img src={clock} alt="clock" className="w-3" />
              Ежедневно с 9:00 до 21:00
            </div>
            <div className="font-semibold text-gray-800">
              8 (800) <span className="font-bold">800-00-00</span>
            </div>
            <div className="font-semibold text-gray-800">
              8 (495) <span className="font-bold">700-00-00</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-xs text-gray-700">
            <img src={mail} alt="mail" className="w-4" />
            <span className="hidden lg:inline">youremail@mailbox.ru</span>
          </div>

          <button className="hidden sm:inline-block bg-orange-500 text-white p상x-4 py-2 rounded-xl hover:bg-orange-600 transition">
            Заказать звонок
          </button>
        </div>
      </div>
    </header>
  );
};

const Info = ({ icon, text }) => (
  <div className="flex items-center gap-2 whitespace-nowrap text-xs">
    <img src={icon} alt="icon" className="w-3 h-3" />
    <span>{text}</span>
  </div>
);

export default Header_center;
