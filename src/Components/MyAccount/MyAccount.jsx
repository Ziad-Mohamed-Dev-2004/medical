import React from 'react'
import style from './MyAccount.module.css'
import profileimg from '../../assets/profileimg.png'
export default function MyAccount() {
  return <>
       <div className={`${style.MyAccount} min-vh-100  `} style={{paddingTop:'135px', paddingBottom:'130px'}}>
        
        <div className='container text-center z-1 position-relative '>
          <h1 className='secondary-Green mb-4'>حسابي</h1>
          <div className={`row  mx-auto g-0 p-3  ${style.borderCard} rounded-4 `}>
             <div className={`col-5   border-3 ${style.borderStartBlue} d-flex flex-column align-items-center justify-content-center p-3 `}>
              <img src={profileimg} className=' rounded-circle img-fluid ' alt=""style={{width:'150px', height:'150px'}}/>
              <h3 className='primary-Blue'>علي عماد </h3>
              <h3 className='Gray'>الفلل بنها القليوبيه</h3>
             </div>
             <div className="col-7  p-3 ">

              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4 mb-3`}>
                <h4 className='fw-bold mt-3'>رقم التليفون : </h4>
                <p className='fs-4 fw-bold primary-Blue'>01020304050</p>
              </div>
              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4 mb-3`}>
                <h4 className='fw-bold mt-3'>البريد الإلكتروني :</h4>
                <p className='fs-4 fw-bold primary-Blue'>aliemad@gmail.com</p>
              </div>
              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4`}>
                <h4 className='fw-bold mt-3'>الرقم السري  </h4>
                <p className='fs-4 fw-bold primary-Blue'>*************</p>
              </div>

             </div>

          </div>
        </div>


       </div>
  </> 
    
  
}
