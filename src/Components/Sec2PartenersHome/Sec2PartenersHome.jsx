import React from 'react'
import './Sec2PartenersHome.module.css'
import part1 from '../../assets/part1.jpg'
import part2 from '../../assets/part2.png'
import part3 from '../../assets/part3.jpg'
import part4 from '../../assets/part4.jpg'
export default function Sec2PartenersHome() {
  return <>
        {/* section2 parteners */}
  <div className=" text-center bg-white  mt-5 border-Green-top-bottom py-3">
    <h2 className='Dark-Green  fs-1'>شركاؤنا</h2>
    <p className='Gray fs-5'>نتعاون مع عدد من المستشفيات والمراكز الطبية الموثوقة لتوفير أفضل خدمات الرعاية الصحية</p>
    <div className='row   justify-content-center align-items-center  mt-4 pt-1 mx-0'>
      <img src={part1} className='col-1 mx-5' alt="" />
      <img src={part2} className='col-1 mx-5' alt="" />
      <img src={part3} className='col-1 mx-5' alt="" />
      <img src={part4} className='col-1 mx-5' alt="" />

    </div>
  </div>
  </>
}
