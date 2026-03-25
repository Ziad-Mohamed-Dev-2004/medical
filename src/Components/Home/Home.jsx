import React from 'react'
import bgicon from '../../assets/icons.png'
import bg2icon from '../../assets/icons2.png'
import sec1home from '../../assets/sec1home.png'
import sec4home from '../../assets/sec2home.png'
import bgAll from '../../assets/bgAll.png'
import part1 from '../../assets/part1.jpg'
import part2 from '../../assets/part2.png'
import part3 from '../../assets/part3.jpg'
import part4 from '../../assets/part4.jpg'
import serv1 from '../../assets/serv1.png'
import serv2 from '../../assets/serv2.png'
import serv3 from '../../assets/serv3.png'
import { Link } from 'react-router-dom'

import './Home.module.css'

export default function Home() {
  return <>
    {/* section1 main */}
  <div className='  d-flex align-items-center justify-content-center vh-100 w-100 py-5' style={{backgroundImage:`url(${bgicon})`,backgroundSize:'cover',backgroundPosition:'center' }}>
    <div className="row p-5 flex-nowrap  mt-5 g-5   mx-auto">
    <div className='col-6 p-5 me-5 mt-5 '>
      <h1 className="primary-Blue fw-bold " style={{fontSize:65}}>Medical Nest</h1>
      <p className=' text-light my-5 fs-5'>شفاء منصة رقمية متخصصة تربطك بمقدمي الرعاية الصحية، لتساعدك في العثور على الحضانات، العنايات المركزة، والطاقم الطبي المتاح بسهولة وسرعة. نوفر لك إمكانية معرفة الأماكن المتوفرة والاطلاع على التفاصيل واختيار الرعاية المناسبة في الوقت الذي تحتاجه</p>
      <Link to='/Register'><button className="btn btn-Blue p-3  w-25 fs-5 ">انشاء حساب</button></Link>
    </div>

    <div className='col-6'><img className=' ' src={sec1home} alt="" /></div>
    </div>
  </div>

    {/* section2 parteners */}
  <div className=" text-center my-5 border-Green py-3">
    <h2 className='Dark-Green  fs-1'>شركاؤنا</h2>
    <p className='Gray fs-5'>نتعاون مع عدد من المستشفيات والمراكز الطبية الموثوقة لتوفير أفضل خدمات الرعاية الصحية</p>
    <div className='row   justify-content-center align-items-center  mt-4 pt-1'>
      <img src={part1} className='col-1 mx-5' alt="" />
      <img src={part2} className='col-1 mx-5' alt="" />
      <img src={part3} className='col-1 mx-5' alt="" />
      <img src={part4} className='col-1 mx-5' alt="" />

    </div>
  </div>

  {/* section3 our services */}

  <div className="pb-5 pt-4">
    <div className="text-center mb-5 ">
      <h2 className="Dark-Green fw-bold " style={{fontSize:35}}>خدماتنا</h2>
      <p className="Gray fs-5">نقدم مجموعة متنوعة من الخدمات الطبية لتقديم أفضل رعاية صحية</p>
    </div>
    <div className="row justify-content-center align-items-top gx-5 p-5  ">
      
      <div className="col-3 mx-5 row service rounded-3 h-25">
        <Link to='/Incubators' className='text-decoration-none'>
        <div className="text-center w-100">
        
        <img src={serv1} className='w-75 pb-3' alt="" />
        <h3 className="text-center primary-Blue fs-4">اعرف أماكن الحضانات المتاحة واحجز لطفلك بسهولة</h3>
        
        </div>
        </Link>
      </div>
      
      
      <div className="col-3 mx-5  service rounded-3 h-25"> 
        <Link to='/IntensiveCare' className='text-decoration-none'>
        <div className="text-center w-100">
        
        <img src={serv2} className='w-75 pb-3 ' alt="" />
        <h3 className="text-center primary-Blue fs-4">اعرف المستشفيات المتاح فيها عناية مركزة واحجز فورًا</h3>
        
      </div>
      </Link>
      </div>
      
      <div className="col-3 mx-5 service rounded-3 h-25">
        <Link to='/MedicalStaff' className='text-decoration-none'>
        <div className="text-center w-100">
        <img src={serv3} className='w-75 pb-3' alt="" />
        <h3 className="text-center primary-Blue fs-4">احجز أو اطلب طاقم طبي للمتابعة في المنزل أو أي مكان</h3>
        </div>
        </Link>
      </div>
      
    </div>
  </div>

  {/* section4 Your well-being is our priority */}

 
      <div className='  d-flex align-items-center justify-content-center  w-100 ' style={{backgroundImage:`url(${bg2icon})`,backgroundSize:'cover',backgroundPosition:'center' }}>
    <div className="row  flex-nowrap      mx-auto">
      <div className="col-7 d-flex align-items-center justify-content-center pe-5">
    <div className='pe-5 me-5 '>
      <h1 className="secondary-Green fs fw-bold" style={{fontSize:65}}>رعايتك أولويتنا</h1>
      <p className=' text-light my-4 fs-5'>شفاء منصة طبية تسهّل عليك حجز الحضانات والعنايات المركزة والطاقم الطبي المتاح، وتساعدك في الوصول إلى الرعاية المناسبة بسرعة وسهولة</p>
      
        <Link to='/BookNow'><button className="btn btn-Green px-5 py-2  fs-3 fw-bolder " >حجز</button></Link>
      
    </div>
    </div>

    <div className='col-5 d-flex align-items-center justify-content-center'><img className='img-fluid' src={sec4home} alt="" /></div>
    </div>
  </div>

   {/* section5 Our statistics */}

   <div className="w-100" style={{backgroundImage:`url(${bgAll})`,backgroundSize:'cover',backgroundPosition:'center'}}>
   
    <h1>معًا نحو رعاية أفضل</h1>
    <p>إحصائياتنا</p>

    <div>
      <div className="">
        <i className="fa-regular fa-user-group"></i>
        <div>
          <h1>100</h1>
          <p>حجز تم بالفعل </p>
        </div>
      </div>

      <div className="">
        <i className="fa-regular fa-user-group"></i>
        <div>
          <h1>300</h1>
          <p>عناية/ حضانة/ ممرضةمتاحة</p>
        </div>
      </div>
      
    </div>
   </div>
  </>
   
  
}
