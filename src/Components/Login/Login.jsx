import React from 'react'
import './Login.module.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import bgicon from '../../assets/icons.png'


export default function Login() {
  return <>
  <div className='' style={{backgroundImage:`url(${bgicon})`,backgroundSize:'cover',backgroundPosition:'center',minHeight:'100vh'}}>
<div className="container  " >
  <div className="row  align-items-end   justify-content-center  pb-5" style={{paddingTop:'125px'}}>
    <div className="col-5 bg-light text-center  rounded-4 px-5 py-5 mt-5">
      <h2 className='mb-4 primary-Blue  '>تسجيل الدخول</h2>
      <form>
        <input type="email" className='form-control my-3 border-Green py-3' placeholder='البريد الإلكتروني' />
        <input type="password" className='form-control my-3 border-Green py-3' placeholder='الرقم السري' />
        <button className='btn btn-Green w-100 py-3 fs-4 fw-bold'>تسجيل</button>
      </form>
      <p className='text-center mt-5 '>ليس لديك حساب؟<Link to="/Register" className='text-decoration-none secondary-Green'>إنشاء حساب</Link></p>
    </div>
  </div>
</div>
</div>
  </>
}
