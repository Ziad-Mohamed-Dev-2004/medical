import React, { useContext } from 'react'
import style from './incubators.module.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Incubator from '../../assets/Incubators.png'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

export default function Incubators() {

//   const {Token}=useContext(ContextAuthontaction);

//   async function getIncubators() {

//   try {
//     const Token = localStorage.getItem('token'); // أو من أي مكان بتخزنه فيه

//     let { data } = await axios.get('https://medical-nest-back-end.vercel.app/services/care', {
//       headers: { 
//         Authorization: `Bearer ${Token}` 
//       }
//     });

//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }

// }
// console.log(Token);
// useEffect(()=>{

// getIncubators()

// },[Token])
  return <>  
    <div className=" bg-white ">
      <div className={` container d-flex flex-column align-items-center justify-content-center min-vh-100 bgAll`} style={{paddingTop:'60px'}}>
        
        <div className="mt-5 pt-5 mb-4 z-1 d-flex justify-content-center align-items-center gap-3" style={{position:'relative'}}>
        <img src={Incubator} alt="" className="" />
        <h1 className="  m-0 text-center primary-Blue fs-2 fw-bold">
          حضانات الأطفال
        </h1>
        
        </div>
        <div className='row pb-5 pt-3  w-100 g-4 z-1'>
          <div className='col-3 ' >
            <div className={` pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card `} style={{overflow:'hidden'}} >
              
              <h3 className='mt-2 m2-3 '> مستشفي اطفال بنها  </h3>
              <h5 className='primary-Blue m-0 fs-5 '> العنوان : القليوبية بنها اهرام  </h5>
              <h5 className='primary-Blue  m-0 fw-normal '> 🍼 حضانات أطفال : <span className=' secondary-Green fs-5 fw-bold'>5 متاح </span></h5>
              <h5 className='primary-Blue  m-0 fw-normal'> 👶(NICU) حضانات  : <span className=' secondary-Green fs-5 fw-bold'>3 متاح </span></h5>
             <Link to="/incubatorDetails" className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'> تفاصيل </Link>
            </div>
          </div>
          <div className='col-3 ' >
            <div className={` pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card `} style={{overflow:'hidden'}} >
              
              <h3 className='mt-2 m2-3 '> مستشفي اطفال بنها  </h3>
              <h5 className='primary-Blue m-0 fs-5 '> العنوان : القليوبية بنها اهرام  </h5>
              <h5 className='primary-Blue  m-0 fw-normal '> 🍼 حضانات أطفال : <span className=' secondary-Green fs-5 fw-bold'>5 متاح </span></h5>
              <h5 className='primary-Blue  m-0 fw-normal'> 👶(NICU) حضانات  : <span className=' secondary-Green fs-5 fw-bold'>3 متاح </span></h5>
              <Link to="/incubatorDetails" className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'> تفاصيل </Link>
            </div>
          </div>
          <div className='col-3 ' >
            <div className={` pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card `} style={{overflow:'hidden'}} >
              
              <h3 className='mt-2 m2-3 '> مستشفي اطفال بنها  </h3>
              <h5 className='primary-Blue m-0 fs-5 '> العنوان : القليوبية بنها اهرام  </h5>
              <h5 className='primary-Blue  m-0 fw-normal '> 🍼 حضانات أطفال : <span className=' secondary-Green fs-5 fw-bold'>5 متاح </span></h5>
              <h5 className='primary-Blue  m-0 fw-normal'> 👶(NICU) حضانات  : <span className=' secondary-Green fs-5 fw-bold'>3 متاح </span></h5>
              <Link to="/incubatorDetails" className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'> تفاصيل </Link>
            </div>
          </div>
          <div className='col-3 ' >
            <div className={` pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card `} style={{overflow:'hidden'}} >
              
              <h3 className='mt-2 m2-3 '> مستشفي اطفال بنها  </h3>
              <h5 className='primary-Blue m-0 fs-5 '> العنوان : القليوبية بنها اهرام  </h5>
              <h5 className='primary-Blue  m-0 fw-normal '> 🍼 حضانات أطفال : <span className=' secondary-Green fs-5 fw-bold'>5 متاح </span></h5>
              <h5 className='primary-Blue  m-0 fw-normal'> 👶(NICU) حضانات  : <span className=' secondary-Green fs-5 fw-bold'>3 متاح </span></h5>
              <Link to="/incubatorDetails" className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'> تفاصيل </Link>
            </div>
          </div>
          <div className='col-3 ' >
            <div className={` pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card `} style={{overflow:'hidden'}} >
              
              <h3 className='mt-2 m2-3 '> مستشفي اطفال بنها  </h3>
              <h5 className='primary-Blue m-0 fs-5 '> العنوان : القليوبية بنها اهرام  </h5>
              <h5 className='primary-Blue  m-0 fw-normal '> 🍼 حضانات أطفال : <span className=' secondary-Green fs-5 fw-bold'>5 متاح </span></h5>
              <h5 className='primary-Blue  m-0 fw-normal'> 👶(NICU) حضانات  : <span className=' secondary-Green fs-5 fw-bold'>3 متاح </span></h5>
              <Link to="/incubatorDetails" className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'> تفاصيل </Link>
            </div>
          </div>
          <div className='col-3 ' >
            <div className={` pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card `} style={{overflow:'hidden'}} >
              
              <h3 className='mt-2 m2-3 '> مستشفي اطفال بنها  </h3>
              <h5 className='primary-Blue m-0 fs-5 '> العنوان : القليوبية بنها اهرام  </h5>
              <h5 className='primary-Blue  m-0 fw-normal '> 🍼 حضانات أطفال : <span className=' secondary-Green fs-5 fw-bold'>5 متاح </span></h5>
              <h5 className='primary-Blue  m-0 fw-normal'> 👶(NICU) حضانات  : <span className=' secondary-Green fs-5 fw-bold'>3 متاح </span></h5>
              <Link to="/incubatorDetails" className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'> تفاصيل </Link>
            </div>
          </div>
          
                  
      </div>
    </div>
    </div>
           </> 
}
