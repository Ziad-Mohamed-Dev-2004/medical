import React from 'react'
import {Outlet} from 'react-router-dom'
import NavbarUser from '../NavbarUser/NavbarUser'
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
