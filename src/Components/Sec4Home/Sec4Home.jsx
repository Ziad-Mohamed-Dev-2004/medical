import React from 'react'
import './Sec4Home.module.css'
import { Link } from 'react-router-dom'
import bg2icon from '../../assets/icons2.png'
import sec4home from '../../assets/sec2home.png'

export default function Sec4Home() {
  return <>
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
  </>
}
