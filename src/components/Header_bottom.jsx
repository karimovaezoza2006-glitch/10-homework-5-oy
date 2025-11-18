import React from "react";
import { NavLink } from "react-router-dom";
import menuIcon from "../assets/img/menu.svg"; 

const Header_bottom = () => {
  return (
    <div className="w-full bg-white shadow-sm ">
      <div className="max-w-[1400px] mx-auto px-4 flex items-center h-[45px]">

        {/* Left: Yellow catalog button */}
        <div className="flex items-center bg-yellow-400 hover:bg-yellow-500 transition px-5 h-full cursor-pointer">
          <img src={menuIcon} alt="menu" className="w-5 mr-3" />
          <span className="text-black font-medium text-sm whitespace-nowrap">
            Каталог товаров
          </span>
        </div>

        {/* Center: Nav links */}
        <nav className="flex items-center gap-16 ml-10 text-sm text-black">
          <NavItem to="/company" label="О компании" />
          <NavItem to="/reviews" label="Отзывы" />
          <NavItem to="/works" label="Наши работы" />
          <NavItem to="/delivery" label="Доставка" />
          <NavItem to="/contacts" label="Контакты" />
        </nav>

      </div>
    </div>
  );
};

const NavItem = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `transition ${
        isActive ? "text-yellow-500 font-semibold" : "hover:text-yellow-600"
      }`
    }
  >
    {label}
  </NavLink>
);

export default Header_bottom;
