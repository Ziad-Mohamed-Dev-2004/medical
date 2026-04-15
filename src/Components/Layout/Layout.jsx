import React from 'react'
import {Outlet} from 'react-router-dom'
import NavbarUser from '../NavbarUser/NavbarUser'
import NavbarNurse from '../NavbarNurse/NavbarNurse'
import NavbarHospital from '../NavbarHospital/NavbarHospital'
import NavbarAdmin from '../NavbarAdmin/NavbarAdmin'
import Footer from '../Footer/Footer'


export default function Layout({isLoggedIn}) {
  return <>
      <NavbarUser isLoggedIn={isLoggedIn}/>
      
    <div className='' >
    <Outlet/>
    </div>

    <Footer/>

  </> 

  
}
