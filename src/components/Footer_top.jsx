import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function FooterTop() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="w-full bg-[#2A2A2A] text-white py-6 border-t-4 border-purple-400">
      <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        {/* Logo section */}
        <div data-aos="fade-up" className="flex items-center gap-2">
          <div className="w-6 h-6 bg-orange-500 rounded"></div>
          <div className="w-6 h-6 bg-white rounded"></div>
          <div className="w-6 h-6 bg-yellow-400 rounded"></div>
          <p className="text-xs mt-1">Логотип вашего магазина</p>
        </div>

        {/* Address */}
        <div data-aos="fade-up" className="text-sm leading-5">
          <p className="font-semibold">Наш адрес:</p>
          <p>Москва, ул. Новокосимская д.7</p>
        </div>

        {/* Working Hours */}
        <div data-aos="fade-up" className="text-sm leading-5">
          <p className="font-semibold">График работы:</p>
          <p>
            Ежедневно с <span className="text-orange-400 font-semibold">9:00 до 21:00</span>
          </p>
        </div>

        {/* Call Button */}
        <div data-aos="fade-up" className="flex justify-start md:justify-end">
          <button className="px-5 py-3 bg-orange-500 hover:bg-orange-600 transition rounded-lg text-white font-semibold flex items-center gap-2 shadow-md">
                        Заказать звонок
          </button>
        </div>
      </div>
    </div>
  );
}
