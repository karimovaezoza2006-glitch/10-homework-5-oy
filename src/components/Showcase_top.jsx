import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Rasm
import gazebo from "../assets/img/showcase.png";

export default function Showcase_top() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="w-full bg-[#f9f9f9] overflow-hidden py-6 flex justify-center items-center relative ">
      <div
        data-aos="zoom-in"
        className=" drop-shadow-xl max-w-[1500px] mx-auto  sm:px-6 lg:px-8"
      >
        <img src={gazebo} alt="gazebo" className="w-full object-contain" />
      </div>
    </section>
  );
}
