import React from 'react'

import SecHomeVideo from '../SecHomeVideo/SecHomeVideo'
import Sec1MainHome from '../Sec1MainHome/Sec1MainHome'
import Sec2PartenersHome from '../Sec2PartenersHome/Sec2PartenersHome'
import Sec3OurServicesHome from '../Sec3OurServicesHome/Sec3OurServicesHome'
import SecBannerMobile from '../SecBannerMobile/SecBannerMobile'
import Sec4Home from '../Sec4Home/Sec4Home'
import Sec5StatisticsHome from '../Sec5StatisticsHome/Sec5StatisticsHome'

import './HomeUser.module.css'

export default function HomeUser() {
  return <>
    <SecHomeVideo/>
    <Sec1MainHome />
    <Sec2PartenersHome />
    <Sec3OurServicesHome />
    <div className="" style={{height:'20vh'}}></div>
    <SecBannerMobile />
    <Sec4Home />
    <Sec5StatisticsHome />

  </>
   
  
}
