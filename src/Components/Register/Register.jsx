import React from 'react'
import './Register.module.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import bgicon from '../../assets/icons.png'


export default function Register() {
  return <>
  <div className='' style={{backgroundImage:`url(${bgicon})`,backgroundSize:'cover',backgroundPosition:'center',minHeight:'100vh'}}>
<div className="container  " >
  <div className="row  align-items-end   justify-content-center  pb-5" style={{paddingTop:'125px'}}>
    <div className="col-5 bg-light text-center  rounded-4 px-5 py-3 mt-5">
      <h1 className='mb-4 primary-Blue  '>انشاء حساب</h1>
      <form>
        <label htmlFor="" className='form-label my-3 secondary-Green fw-bold'>  نوع الحساب : </label>
        <input type="radio" name="gender" value="مريض" className='form-check-input my-3 me-4' />
        <label className='form-check-label my-3 '>مريض</label>
        <input type="radio" name="gender" value="مستشفي" className='form-check-input my-3 me-4' />
        <label className='form-check-label my-3'>مستشفي</label>
        <input type="radio" name="gender" value="ممرض/دكتور" className='form-check-input my-3 me-4' />
        <label className='form-check-label my-3'>ممرض او دكتور</label>

        <input type="text" className='form-control my-3 border-Green py-3' placeholder='اسم المستخدم' />
        <input type="email" className='form-control my-3 border-Green py-3' placeholder='البريد الإلكتروني' />
        <input type="address" className='form-control my-3 border-Green py-3' placeholder='عنوان المستخدم' />
        <input type="tel" className='form-control my-3 border-Green py-3' placeholder='رقم التليفون' />
        <input type="password" className='form-control my-3 border-Green py-3' placeholder='الرقم السري' />
        <input type="password" className='form-control my-3 border-Green py-3' placeholder='تأكيد الرقم السري' />
        <button className='btn btn-Green w-100 py-3 fw-bold fs-4'>انشاء</button>
      </form>
      <p className='text-center mt-5 '>لديك حساب بالفعل؟ <Link to="/Login" className='text-decoration-none secondary-Green'>تسجيل الدخول</Link></p>
    </div>
  </div>
</div>
</div>
  </>
}
