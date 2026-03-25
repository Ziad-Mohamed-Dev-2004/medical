import React from 'react'
import './Sec1MainHome.module.css'
import { Link } from 'react-router-dom'
import bgicon from '../../assets/icons.png'
import sec1home from '../../assets/sec1home.png'

export default function Sec1MainHome() {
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
  </>
}
