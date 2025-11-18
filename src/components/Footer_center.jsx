import React, { useEffect } from "react";
import AOS from "aos";

import whatsapp from "../assets/img/whatsapp.svg";
import vk from "../assets/img/vk.svg";
import instagram from "../assets/img/instagram.svg";

const Footer_center = () => {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  return (
    <footer className="w-full bg-[#1f1f1f] text-white py-12">
      <div
        className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10"
        data-aos="fade-up"
      >

        {/* COLUMN 1 */}
        <FooterSection title="Для покупателей:">
          <FooterLink text="Доставка" />
          <FooterLink text="Гарантия" />
          <FooterLink text="Политика конфиденциальности" />
          <FooterLink text="Отзывы" />
          <FooterLink text="Наши работы" />
        </FooterSection>

        {/* COLUMN 2 */}
        <FooterSection title="О компании:">
          <FooterLink text="О Нас" />
          <FooterLink text="Доставка и оплата" />
          <FooterLink text="Наши работы" />
          <FooterLink text="Контакты" />
          <FooterLink text="Гарантия" />
        </FooterSection>

        {/* COLUMN 3 */}
        <FooterSection title="Категории:">
          <FooterLink text="Беседки" />
          <FooterLink text="Бани" />
          <FooterLink text="Площадки" />
          <FooterLink text="Дома" />
          <FooterLink text="Перголы" />
          <FooterLink text="Бренды" />
        </FooterSection>

        {/* COLUMN 4 — REGION CONTACT */}
        <div className="flex flex-col gap-4" data-aos="fade-left">
          <h3 className="text-base font-semibold">
            Для регионов<br />
            <span className="text-sm font-normal">(звонок бесплатный)</span>
          </h3>

          <p className="text-xl font-semibold">
            8 (800) <span className="text-orange-400 font-bold">800-00-00</span>
          </p>

          <p className="text-sm text-gray-300">
            Email: youremail@mailbox.ru
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-4 mt-2">
            <img src={whatsapp} className="w-6 cursor-pointer" alt="whatsapp" />
            <img src={vk} className="w-6 cursor-pointer" alt="vk" />
            <img src={instagram} className="w-6 cursor-pointer" alt="instagram" />
          </div>
        </div>

        {/* COLUMN 5 — MOSCOW CONTACT */}
        <div className="flex flex-col gap-4" data-aos="fade-left">
          <h3 className="text-base font-semibold">
            Для Москвы<br />и Московской области
          </h3>

          <p className="text-xl font-semibold">
            8 (495) <span className="text-orange-400 font-bold">700-00-00</span>
          </p>

          <p className="text-sm text-gray-300">Сообщить об ошибке на сайте</p>

          <div className="text-sm text-gray-300 mt-2 leading-6">
            ООО “Фаза Групп”<br />
            ИНН: 7751140879<br />
            ОГРН: 1187746273461
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterSection = ({ title, children }) => (
  <div className="flex flex-col gap-4" data-aos="fade-right">
    <h3 className="text-base font-semibold">{title}</h3>
    <div className="flex flex-col gap-2">{children}</div>
  </div>
);

const FooterLink = ({ text }) => (
  <span className="text-gray-300 text-sm hover:text-white cursor-pointer transition">
    {text}
  </span>
);

export default Footer_center;

