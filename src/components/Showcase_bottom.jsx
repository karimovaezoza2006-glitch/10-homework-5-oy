import React from 'react'
import bottom1 from "../assets/img/bottom1.svg"
import bottom2 from "../assets/img/bottom2.svg"
import bottom3 from "../assets/img/bottom3.svg"
import bottom4 from "../assets/img/bottom4.svg"
import bottom5 from "../assets/img/bottom5.svg"

const Showcase_bottom = () => {
  return (
    <div>
      <section className="bg-[#f9f9f9] overflow-hidden py-6">
      
        <div className="max-w-[1500px] mx-auto  sm:px-6 lg:px-8">
          
          <div className="flex flex-wrap items-center justify-between lg:gap-8">
            
            <div className="flex items-center gap-4 min-w-[200px]">
              <img src={bottom1} alt="gazebo" className="object-contain w-[79px] h-[79px]" />
              <p className="text-sm lg:text-base leading-tight">
                Изготовливаем конструкции <br /> по вашему дизайн-проекту
              </p>
            </div>

            <div className="flex items-center gap-4 min-w-[200px]">
              <img src={bottom2} alt="gazebo" className="object-contain w-[79px] h-[79px] " />
              <p className="text-sm lg:text-base leading-tight">
                Изготовили более 2 400 <br /> деревянных конструкций
              </p>
            </div>

            <div className="flex items-center gap-4 min-w-[200px]">
              <img src={bottom3} alt="gazebo" className="object-contain w-[79px] h-[79px] " />
              <p className="text-sm lg:text-base leading-tight">
                Собственное производство <br /> площадью 6 000 м²
              </p>
            </div>

            <div className="flex items-center gap-4 min-w-[200px]">
              <img src={bottom4} alt="gazebo" className="object-contain w-[79px] h-[79px] " />
              <p className="text-sm lg:text-base leading-tight">
                Производим изделия из<br /> дерева с 1998 года
              </p>
            </div>

           
          </div>
        </div>
      </section>
    </div>
  )
}

export default Showcase_bottom