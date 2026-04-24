import React from 'react'
import './ICUDetails.module.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import IntensiveCare from '../../assets/IntensiveCare.png'
export default function ICUDetails() {
  return <>
    <div className='bgAll min-vh-100 d-flex flex-column align-items-center justify-content-center py-5 ' >

      <div className="z-1  d-flex flex-column align-items-center justify-content-center gap-1 w-75" style={{position:'relative'}}>
      <div className="mt-5 pt-5 mb-4  d-flex justify-content-center align-items-center gap-3" style={{position:'relative'}}>
        <img src={IntensiveCare} alt="" className="" />
        <h1 className="  m-0 text-center primary-Blue fs-2 fw-bold">
         عناية مركزة
        </h1>
      
      </div>
      <div className="borderCard py-4 px-3 rounded-4 d-flex flex-column align-items-center justify-content-center gap-1  w-75" >
        
        <h3 className=''> مستشفي بنها الجامعي  </h3>

        <div className="d-flex flex-column align-items-start justify-content-center gap-3  w-100">
        <h5 className='primary-Blue m-0 fs-5 fw-normal'>  عنوان المستشفي : القليوبية بنها اشارة    </h5>
        <h5 className='primary-Blue m-0 fs-5 fw-normal'> رقم التليفون : 0123456789 </h5>
        </div>

        <div className=" row align-items-start justify-content-between   w-100 mt-3">
          <div className="col-6  d-flex flex-column align-items-start justify-content-center gap-4">
            <h5 className="primary-Blue m-0 fs-5 fw-normal "> 🏥 عناية مركزة للكبار (ICU) :  <span className='secondary-Green fw-bold'> 5 سرير </span> </h5>
            <h5 className="primary-Blue m-0 fs-5 fw-normal "> ❤️ عناية القلب (CCU) : <span className='secondary-Green fw-bold'> 3 سرير </span> </h5>
            
          </div>
          <div className="col-6  d-flex flex-column align-items-start justify-content-center gap-1"> 
            <h5 className="primary-Blue m-0 fs-5 fw-normal ">👶عناية اطفال (PICU) :  <span className='secondary-Green fw-bold'> 1 سرير </span> </h5>
           
            <div className="">
            <h5 className=" primary-Blue fw-normal"> لحالات : </h5>
            <ul className='primary-Blue'>
              <li className=''> <p className="m-0 fs-5"> من عمر شهر تقريبا لحد سن المراهقة  </p></li>
              <li className=''> <p className="m-0 fs-5">  مشاكل تنفس شديدة  </p></li>
              <li className=''> <p className="m-0 fs-5">  حوادث  </p></li>
              <li className=''> <p className="m-0 fs-5">  بعد العمليات الكبيرة   </p></li>
              
            </ul>
            </div>
         </div>
        </div>

      </div>
      <Link to="/BookICU" className=' rounded-4 px-5 py-3 mt-3 border-0 btn-Blue-card text-center text-decoration-none link fs-4 fw-bold' style={{width:'20%'}}> حجز </Link>
    </div>

    </div>

  </>
}
