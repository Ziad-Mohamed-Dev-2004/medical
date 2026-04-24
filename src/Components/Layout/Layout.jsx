import React from 'react'
import {Outlet} from 'react-router-dom'
import NavbarUser from '../NavbarUser/NavbarUser'
import NavbarNurse from '../NavbarNurse/NavbarNurse'
import NavbarHospital from '../NavbarHospital/NavbarHospital'
import NavbarAdmin from '../NavbarAdmin/NavbarAdmin'
import Footer from '../Footer/Footer'


export default function Layout({isLoggedIn}) {
    const navbars = {
  1: <NavbarUser isLoggedIn={isLoggedIn} />,
  2: <NavbarNurse isLoggedIn={isLoggedIn} />,
  3: <NavbarHospital isLoggedIn={isLoggedIn} />,
  4: <NavbarAdmin isLoggedIn={isLoggedIn} />,
};
  const role=1
  return <>




{navbars[role] || null}
    <div className='' >
    <Outlet/>
    </div>

    <Footer/>

  </> 

  
}
