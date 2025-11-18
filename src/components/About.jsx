import React from 'react'
import about from "../assets/img/about.png"
import line from "../assets/img/line.svg"  
import qushtirnoq from "../assets/img/qushtirnoqcha.svg"  

const About = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-[1500px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 bg-white rounded-2xl shadow-lg overflow-hidden">
          
          {/* Matn qismi */}
          <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
            <h4 className="font-normal text-[32px] leading-tight text-black mb-6">
              Немного о нас
            </h4>
            <img  src={line} alt="Декоративная линия" className="w-full " />
          <p className='font-light text-base leading-[1.585] text-black py-[20p]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. At lacus integer nunc, ornare ipsum lorem nulla est. Augue eros adipiscing nec senectus duis nibh. In faucibus adipiscing tellus enim, consequat integer accumsan. Ultrices ipsum nulla consequat malesuada enim mollis est. </p>
           <div className='flex  items-start gap-1'>
            <img  src={qushtirnoq} alt="Декоративная линия" className="w-[30px] py-2"/>
           <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. At lacus integer nunc, ornare ipsum lorem nulla est. Augue eros adipiscing nec senectus duis nibh. In faucibus adipiscing tellus enim, consequat integer accumsan. Ultrices ipsum nulla consequat malesuada enim mollis est. Venenatis, sagittis, amet ornare donec purus suscipit nam sodales. Varius sit amet nullam dictumst massa consequat odio faucibus. </p>
           </div>
            <p className='font-light text-base leading-[1.585] text-black opacity-50 px-3'>Никита Данилов, Руководитель компании</p>
          </div>
         
          {/* Rasm qismi */}
          <div className="w-full lg:w-1/2">
            <img 
              src={about} 
              alt="Наша беседка в саду" 
              className="w-full h-full object-cover rounded-r-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About