import React, { useContext } from 'react'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logoNav.png'
import ProfilePhotoNurse from '../../assets/ProfilePhotoNurse.png'
import ProfilePhotoFemale from '../../assets/ProfilePhotoFemale.png'
import style from './NavbarNurse.module.css'
import { useState } from 'react'
export default function NavbarNurse() {

const { UserData, isLoggedIn } = useContext(ContextAuthontaction);

console.log("Navbar render → UserData:", UserData, "| isLoggedIn:", isLoggedIn);

const Gender = UserData?.gender;
const location = useLocation();

const isHome =location.pathname === '/' || location.pathname === '/Home'; 
const isBookNow = location.pathname === '/BookNow'; 
const isBookingRequests = location.pathname === '/BookingRequests'; 


  return <>
    
      <nav className="navbar navbar-expand-lg bg-gray mx-5 my-4  py-3 border-Blue position-fixed start-0 end-0 z-3 " style={{borderRadius: '50px' ,height:'75px',backgroundColor:'#F5F5F5'}}> 
  <div className="container-fluid ">
    <Link className="navbar-brand d-flex align-items-center " to="/"><h5 className='primary-Blue me-5 my-auto'>Medical Nest</h5><img src={logo} alt="" className=' img-fluid my-3 ms-1 me-1 ' style={{ width: '100px', height: '100px', borderRadius: '50px' }} /> </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse  " id="navbarSupportedContent">
      <ul className="navbar-nav  mb-lg-0  ">
        <li className="nav-item mx-2 ">
          <Link className={`nav-link fs-5 fw-bold Dark-Blue   ${isHome ? 'navLiMain':'navLi'} `} aria-current="page" to="/">الرئيسية</Link>
        </li> 
        <li className="nav-item mx-3">
          <Link className={`nav-link fs-5 fw-bold Dark-Blue   ${isBookNow ? 'navLiMain':'navLi'} `} to="/BookNow">طلبات الحجز </Link>
        </li>
        <li className="nav-item mx-2 ">
          <Link className={`nav-link fs-5 fw-bold Dark-Blue   ${isBookingRequests ? 'navLiMain':'navLi'} `} to="/BookingRequests"> الحجوزات </Link>
        </li>
      </ul>

            {isLoggedIn ? (
      <ul className='d-flex align-items-center ms-5 mb-lg-0 me-auto'>
        <li className="nav-link ms-2 d-flex align-items-center" style={{ gap: "15px" }}>
          
          <Link to='/MyAccount' className='text-decoration-none '>
          
            <div  className="d-flex align-items-start bg-white border-Green rounded-4 px-4 py-1 " style={{ overflow:'hidden', textOverflow: 'ellipsis', height:'65px', width:'250px' }}>
               {/* الصورة */}
            <img 
               src={Gender===0 ? ProfilePhotoMale : ProfilePhotoFemale}
                alt="user"
                className="rounded-circle"
                style={{ width: "60px", height: "60px", objectFit: "cover" }}
              />
              {/* النص */}
              <div className="me-3 text-end" style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h5 className='primary-Blue mb-1 fw-bold'> {UserData?.username} </h5>
                <h6 className='text-muted mb-0 '
                style={{
               display: "-webkit-box",
               WebkitLineClamp: 1,
               WebkitBoxOrient: "vertical",
               overflow: "hidden",
               textOverflow: "ellipsis",
               minHeight: "20px",
             }}> {UserData?.address} </h6>
              </div>
             
      
            </div>
            
          </Link>
        </li>
      </ul>
            ) : (
              <ul className='d-flex align-items-center ms-5 mb-lg-0 me-auto'>
                <li className="nav-link ms-2"><Link to='/Login'><button className="btn btn-outline-Blue w-100 fw-bold">تسجيل الدخول</button></Link> </li>
                <li className="nav-link"><Link to='/Register'><button className="btn btn-Blue  w-100">انشاء حساب</button></Link></li>
              </ul>
            )}

    </div>
  </div>
</nav>
  </>
}
