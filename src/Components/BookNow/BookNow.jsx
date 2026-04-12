import React from 'react'
import './BookNow.module.css'
import Sec3OurServicesHome from '../Sec3OurServicesHome/Sec3OurServicesHome'
import Sec2PartenersHome from '../Sec2PartenersHome/Sec2PartenersHome'
import Sec5StatisticsHome from '../Sec5StatisticsHome/Sec5StatisticsHome'

export default function BookNow() {
  return  <>
  
     <div className='d-flex justify-content-center align-items-center   py-5 flex-column ' style={{height:'80vh',borderBottom :'3px solid color-mix(in srgb, #287CA1 50%, transparent) '}}>
    <h1 className='mt-5 pt-5 pb-4 primary-Blue fw-bold' style={{fontSize:'65px'}}>احجز الان</h1>
    <p className='Gray fs-5'>اللهم دوام الصحة والعافية لك ولمن تحب</p>

  </div>
 <Sec3OurServicesHome />
  <Sec2PartenersHome />
  <Sec5StatisticsHome />
  </>

}
