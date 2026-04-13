import React from 'react'
import './Sec3OurServicesHome.module.css'
import { Link } from 'react-router-dom'
import serv1 from '../../assets/serv1.jpg'
import serv2 from '../../assets/serv2.jpg'
import serv3 from '../../assets/serv3.jpg'
export default function Sec3OurServicesHome() {
  return <>
    {/* section3 our services */}

  <div className="pb-5 pt-4 m-5 rounded-5 bg-white border-Green ">
    <div className="text-center mb-5 ">
      <h2 className="Dark-Green fw-bold " style={{fontSize:35}}>خدماتنا</h2>
      <p className="Gray fs-5">نقدم مجموعة متنوعة من الخدمات الطبية لتقديم أفضل رعاية صحية</p>
    </div>
    <div className="row justify-content-center align-items-top gx-5 p-5  ">
      
      <div className="col-3 mx-5 row service rounded-3 h-25 p-3">
        <Link to='/Incubators' className='text-decoration-none'>
        <div className="text-center w-100 pt-4 ">
        
        <img src={serv1} className='w-75' style={{paddingBottom:'27px'}} alt="" />
        <h3 className="text-center primary-Blue fs-4">اعرف أماكن الحضانات المتاحة واحجز لطفلك بسهولة</h3>
        
        </div>
        </Link>
      </div>
      
      
      <div className="col-3 mx-5  service rounded-3 h-25 p-3"> 
        <Link to='/IntensiveCare' className='text-decoration-none'>
        <div className="text-center w-100">
        
        <img src={serv2} className='w-75 pb-3 ' alt="" />
        <h3 className="text-center primary-Blue fs-4">اعرف المستشفيات المتاح فيها عناية مركزة واحجز فورًا</h3>
        
      </div>
      </Link>
      </div>
      
      <div className="col-3 mx-5 service rounded-3 h-25 p-3">
        <Link to='/MedicalStaff' className='text-decoration-none'>
        <div className="text-center w-100">
        <img src={serv3} className='w-75 pb-3' alt="" />
        <h3 className="text-center primary-Blue fs-4">احجز أو اطلب طاقم طبي للمتابعة في المنزل أو أي مكان</h3>
        </div>
        </Link>
      </div>
      
    </div>
  </div>
  </>
}
