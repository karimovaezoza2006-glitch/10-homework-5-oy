import React from "react";
import { Link } from "react-router-dom";

// ICONLAR
import locationIcon from "../assets/img/location.svg";
import arrowDownIcon from "../assets/img/arrow-down.svg";

const Header_top = () => {
  return (
    <div className="w-full bg-[#3a241d] text-white text-sm py-2">
      <div className="mx-auto  max-w-[1400px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-5">

        {/* Left Items */}
        <div className="flex items-center gap-6 whitespace-nowrap overflow-x-auto">

          {/* City */}
          <div className="flex items-center gap-2">
            <img src={locationIcon} alt="location" className="w-4 h-4" />
            <span>Ваш город: Константинополь</span>
            <img src={arrowDownIcon} alt="arrow" className="w-3 h-3" />
          </div>

          {/* Office */}
          <div className="flex items-center gap-2">
            <img src={locationIcon} alt="location" className="w-4 h-4" />
            <span>Наш офис: Москва, ул. Новоселицкая д.7</span>
          </div>
        </div>

        {/* Right Menu */}
        <div className="flex items-center gap-6 whitespace-nowrap overflow-x-auto">
          <Link to="/articles" className="hover:text-yellow-400 transition">Статьи</Link>
          <Link to="/payment" className="hover:text-yellow-400 transition">Оплата</Link>
          <Link to="/garant" className="hover:text-yellow-400 transition">Гарантия</Link>
          <Link to="/dealers" className="hover:text-yellow-400 transition">Дилерам</Link>
          <Link to="/jobs" className="hover:text-yellow-400 transition">Вакансии</Link>
        </div>

      </div>
    </div>
  );
};

export default Header_top;
