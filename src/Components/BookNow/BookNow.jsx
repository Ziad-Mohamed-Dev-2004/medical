import React from 'react'
import './BookNow.module.css'
import { Link } from 'react-router-dom'
import serv1 from '../../assets/serv1.jpg'
import serv2 from '../../assets/serv2.jpg'
import serv3 from '../../assets/serv3.jpg'
import Sec2PartenersHome from '../Sec2PartenersHome/Sec2PartenersHome'
import Sec5StatisticsHome from '../Sec5StatisticsHome/Sec5StatisticsHome'

export default function BookNow() {
  return  <>
  
     <div className='pt-5 bg-white ' >
   
  {/* section3 our services */}

  <div className=" pt-4 mt-5">
    <div className="text-center mb-5 mt-5">
      <h2 className="Dark-Green fw-bold " style={{fontSize:35}}> احجز الان</h2>
      <p className="Gray fs-5">اللهم دوام الصحة والعافية لك ولمن تحب</p>
    </div>
    <div className="row justify-content-center align-items-top gx-5  pt-4  mx-0">
      
      <div className="col-3 mx-5 row service rounded-3 h-25 p-3">
        <Link to='/Incubators' className='text-decoration-none'>
        <div className="text-center w-100 pt-4 ">
        
        <img src={serv1} className='w-75' style={{paddingBottom:'27px'}} alt="" />
        <h3 className="text-center primary-Blue fs-4">حضانات اطفال</h3>
        
        </div>
        </Link>
      </div>
      
      
      <div className="col-3 mx-5  service rounded-3 h-25 p-3"> 
        <Link to='/IntensiveCare' className='text-decoration-none'>
        <div className="text-center w-100">
        
        <img src={serv2} className='w-75 pb-3 ' alt="" />
        <h3 className="text-center primary-Blue fs-4"> عناية مركزة </h3>
        
      </div>
      </Link>
      </div>
      
      <div className="col-3 mx-5 service rounded-3 h-25 p-3">
        <Link to='/MedicalStaff' className='text-decoration-none'>
        <div className="text-center w-100">
        <img src={serv3} className='w-75 pb-3' alt="" />
        <h3 className="text-center primary-Blue fs-4"> طاقم طبي </h3>
        </div>
        </Link>
      </div>
      
    </div>
  </div>
  <Sec2PartenersHome />
  <Sec5StatisticsHome />
   </div>
  </>

}
