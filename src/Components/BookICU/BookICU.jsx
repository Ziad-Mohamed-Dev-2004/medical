import React from 'react'
import './BookICU.module.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import IntensiveCare from '../../assets/IntensiveCare.png'
import { useFormik } from 'formik'
export default function BookICU() {
  const formik = useFormik({
    initialValues: {
      typeICU: '',
      patientName: '',
      phone: '',
      medicalCondition: ''
    },
    onSubmit: (values) => {
      // Handle form submission
    }
  });

  return <>
          <div className='bgAll min-vh-100 d-flex flex-column align-items-center justify-content-center py-5 ' >

      <div className="z-1  d-flex flex-column align-items-center justify-content-center gap-1 w-75" style={{position:'relative'}}>
      <div className="mt-5 pt-5 mb-4  d-flex justify-content-center align-items-center gap-3" style={{position:'relative'}}>
        <img src={IntensiveCare} alt="" className="" />
        <h1 className="  m-0 text-center primary-Blue fs-2 fw-bold">
         عناية مركزة
        </h1>
      
      </div>
      
      <form onSubmit={formik.handleSubmit} className="d-flex flex-column align-items-center justify-content-center gap-3 w-100">
      <div className="borderCard py-4 px-3 rounded-4 d-flex flex-column align-items-center justify-content-center gap-3  " style={{width:'60%'}} >
        
        <h3 className=''> مستشفي بنها الجامعي  </h3>
        
             <div className="d-flex  flex-column justify-content-center align-items-start gap-3 w-100 mb-3">
                  
                  <div className="fs-5">
                    <input
                      type="radio"
                      name="typeICU"
                      id="ICU"
                      value="0"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="form-check-input me-2"
                    />
                    <label className="me-3" htmlFor="ICU">🏥 عناية مركزة للكبار (ICU) </label>
                  </div>

                  <div className="fs-5">
                    <input
                      type="radio"
                      name="typeICU"
                      id="CCU"
                      value="0"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="form-check-input me-2"
                    />
                    <label className="me-3" htmlFor="CCU">❤️ عناية القلب (CCU)</label>
                  </div>

                  <div className="fs-5">
                    <input
                      type="radio"
                      name="typeICU"
                      id="PICU"
                      value="0"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="form-check-input me-2"
                    />
                    <label className="me-3" htmlFor="PICU">👶 عناية أطفال (PICU)</label>
                  </div>
                  </div>

                  <input type="text" className='form-control  border-Green py-3 bg-transparent' placeholder='اسم المريض'/>
                  <input type="text" className='form-control  border-Green py-3 bg-transparent' placeholder= 'رقم التليفون'/>
                  <textarea className='form-control  border-Green pb-4 pt-3 bg-transparent' placeholder='الحالة الطبية'></textarea>

      </div>
      <Link to="/ConfirmBookingIcu" className=' rounded-4 px-4 py-3 mt-3 border-0 btn-Blue-card text-center text-decoration-none link fs-4 fw-bold' style={{width:'20%'}}>تأكيد الحجز</Link>
      </form>  
    </div>

    </div>
  </>

  
}
