import React, { useContext, useEffect, useState } from 'react'
import './Sec2PartenersHome.module.css'
import part1 from '../../assets/part1.jpg'
import part2 from '../../assets/part2.png'
import part3 from '../../assets/part3.jpg'
import part4 from '../../assets/part4.jpg'
import axios from 'axios'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from "swiper/modules";
import 'swiper/css';

export default function Sec2PartenersHome() {

  const {Token}=useContext(ContextAuthontaction);
  const [Partners, setPartners] = useState([])

async function getPartners() {

  try {
    

    let { data } = await axios.get('https://medical-nest-back-end.vercel.app/home', {
      headers: { 
        Authorization: `Bearer ${Token}` 
      }
    });

   if(data.message==='Done'){
    setPartners(data.data.partners)
    console.log(data.data.partners);
    
   }
  } catch (error) {
    console.log(error);
  }

}

useEffect(()=>{
getPartners()
},[])


  return <> 

        {/* section2 parteners */}

     <div className=" text-center bg-white  mt-5 border-Green-top-bottom py-3">
       <h2 className='Dark-Green  fs-1'>شركاؤنا</h2>
       <p className='Gray fs-5'>نتعاون مع عدد من المستشفيات والمراكز الطبية الموثوقة لتوفير أفضل خدمات الرعاية الصحية</p>
       <div className='row   justify-content-center align-items-center  mt-4 pt-1 mx-0'>

<Swiper

  modules={[Autoplay]}
  spaceBetween={5}
  slidesPerView={3}
  loop={Partners.length > 3}
  speed={3000}
  autoplay={{
    delay: 0, // الوقت بين كل حركة (2 ثانية)
    disableOnInteraction: false, // يفضل شغال حتى لو المستخدم لمس
  }}
>
  {Partners.map((item) => (
    <SwiperSlide key={item._id}>
      <img
        src={item.logo}
        alt={item.name}
        style={{ width: "100%", height: "100px", objectFit: "contain" }}
      />
    </SwiperSlide>
  ))}
</Swiper>

              
   
       </div>
     </div>
  </>
}
