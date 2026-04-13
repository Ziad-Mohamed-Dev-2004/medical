import React from 'react'
import style from'./Sec5StatisticsHome.module.css'
import bgAll from '../../assets/bgAll.png'

export default function Sec5StatisticsHome() {
  return <>
    

   {/* section5 Our statistics */}

   <div className={`w-100 p-5 ${style.Sec5StatisticsHome} bg-white  `} >
   <div className="d-flex flex-column align-items-center justify-content-center p-3">
    <h1 className=' position-relative z-1 Dark-Blue'>معًا نحو رعاية أفضل</h1>
    <p className=' position-relative z-1 fs-5 Dark-Blue'>إحصائياتنا</p>

    <div className='position-relative z-1 d-flex flex-wrap align-items-center justify-content-center  mt-1'>
     
      <div className="d-flex align-items-center gap-3 ">
        
        <div className='d-flex flex-column align-items-end '>
          <h2 className='Dark-Blue fw-bold'>300</h2>
          <p className=' secondary-Green fs-5'>عناية/ حضانة/ ممرضةمتاحة</p>
        </div>
        
        <i className="fa-solid fa-layer-group primary-Blue" style={{fontSize:'35px'}}></i>
      </div>

      <div className="d-flex align-items-center gap-3 me-5">
        
        <div className='d-flex flex-column align-items-end '> 
          <h2 className='Dark-Blue fw-bold'>100</h2>
          <p className=' secondary-Green fs-5'>حجز تم بالفعل </p>
        </div>
        <i className="fa-solid fa-user-group primary-Blue" style={{fontSize:'35px'}}></i>
      </div>


      
    </div>

    </div>
   </div>
  </>
}
