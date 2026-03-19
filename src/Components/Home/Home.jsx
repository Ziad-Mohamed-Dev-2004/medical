import React from 'react'
import bgicon from '../../assets/icons.png'
import sec1home from '../../assets/sec1home.png'
import part1 from '../../assets/part1.jpg'
import part2 from '../../assets/part2.png'
import part3 from '../../assets/part3.jpg'
import part4 from '../../assets/part4.jpg'
import serv1 from '../../assets/serv1.png'
import serv2 from '../../assets/serv2.png'
import serv3 from '../../assets/serv3.png'

import './Home.module.css'

export default function Home() {
  return <>
    {/* section1 main */}
  <div className='  d-flex align-items-center justify-content-center vh-100 w-100 py-5' style={{backgroundImage:`url(${bgicon})`,backgroundSize:'cover',backgroundPosition:'center' }}>
    <div className="row p-5 flex-nowrap  mt-5 g-5   mx-auto">
    <div className='col-6 p-5 me-5 mt-5 '>
      <h1 className="primary-Blue fw-bold">Medical Nest</h1>
      <p className=' text-light my-5 fs-5'>شفاء منصة رقمية متخصصة تربطك بمقدمي الرعاية الصحية، لتساعدك في العثور على الحضانات، العنايات المركزة، والطاقم الطبي المتاح بسهولة وسرعة. نوفر لك إمكانية معرفة الأماكن المتوفرة والاطلاع على التفاصيل واختيار الرعاية المناسبة في الوقت الذي تحتاجه</p>
      <button className="btn btn-Blue p-3  w-25 fs-5 ">انشاء حساب</button>
    </div>

    <div className='col-6'><img className=' ' src={sec1home} alt="" /></div>
    </div>
  </div>

    {/* section2 parteners */}
  <div className=" text-center my-5 border-Green py-2">
    <h2 className='Dark-Green fw-bold'>شركاؤنا</h2>
    <p className='Gray fs-5'>نتعاون مع عدد من المستشفيات والمراكز الطبية الموثوقة لتوفير أفضل خدمات الرعاية الصحية</p>
    <div className='row   justify-content-center align-items-center  mt-4 pt-1'>
      <img src={part1} className='col-1 mx-5' alt="" />
      <img src={part2} className='col-1 mx-5' alt="" />
      <img src={part3} className='col-1 mx-5' alt="" />
      <img src={part4} className='col-1 mx-5' alt="" />

    </div>
  </div>

  {/* section2 our services */}

  <div className="">
    <div className="text-center my-5 ">
      <h2 className="Dark-Green fw-bold">خدماتنا</h2>
      <p className="Gray fs-5">نقدم مجموعة متنوعة من الخدمات الطبية لتقديم أفضل رعاية صحية</p>
    </div>
    <div className="row justify-content-center align-items-center g-5">
      <div className="col-3 mx-5">
        <img src={serv1} className='w-100' alt="" />
        <h3 className="text-center primary-Blue fs-4">اعرف أماكن الحضانات المتاحة واحجز لطفلك بسهولة</h3>
      </div>
      <div className="col-3 mx-5">
        <img src={serv2} className='w-100' alt="" />
        <h3 className="text-center primary-Blue fs-4">اعرف المستشفيات المتاح فيها عناية مركزة واحجز فورًا</h3>
      </div>
      <div className="col-3 mx-5">
        <img src={serv3} className='w-100' alt="" />
        <h3 className="text-center primary-Blue fs-4">احجز أو اطلب طاقم طبي للمتابعة في المنزل أو أي مكان</h3>
      </div>
    </div>
  </div>

 
  </>
   
  
}
