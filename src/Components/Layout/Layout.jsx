import React from 'react'
import {Outlet} from 'react-router-dom'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'


export default function Layout({isLoggedIn}) {
  return <>
      <Navbar isLoggedIn={isLoggedIn}/>
      
    <div className='' >
    <Outlet/>
    </div>

    <Footer/>

  </> 

  
}
