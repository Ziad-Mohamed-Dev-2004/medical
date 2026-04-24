import React from 'react'
import style from './ConfirmBookingIcu.module.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import IntensiveCare from '../../assets/IntensiveCare.png'
import { useFormik } from 'formik'
export default function ConfirmBookingIcu() {
  return <>
        <div className='bgAll min-vh-100 d-flex flex-column align-items-center justify-content-center py-5 ' >

      <div className="z-1  d-flex flex-column align-items-center justify-content-center gap-4 w-75" style={{position:'relative'}}>
      <div className="mt-5 pt-5 mb-4  d-flex justify-content-center align-items-center gap-3" style={{position:'relative'}}>
        <img src={IntensiveCare} alt="" className="" />
        <h1 className="  m-0 text-center primary-Blue fs-2 fw-bold">
        عناية مركزة
        </h1>
      
      </div>
      
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center gap-3 `} style={{width:'37%'}}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
          <div className="border border-2 rounded-circle bg-secondary-Green p-2">
          <i className="fa-solid fa-check fa-3x"></i>
          </div>
          <h3 className=" primary-Blue fw-bold"> تم ارسال طلب الحجز  </h3>
      
      
    </div>

    </div>
  </>
}
