import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/logoNav.png'
export default function Navbar() {
  return <>
    
      <nav className="navbar navbar-expand-lg bg-gray mx-5 my-4  py-3 border-Blue position-fixed start-0 end-0 z-3 " style={{borderRadius: '50px' ,height:'75px',backgroundColor:'F5F5F5'}}> 
  <div className="container-fluid ">
    <Link className="navbar-brand d-flex align-items-center " to="/"><h5 className='primary-Blue me-5 my-auto'>Medical Nest</h5><img src={logo} alt="" className=' img-fluid my-3 ms-1 me-1 ' style={{ width: '115px', height: '115px', borderRadius: '50px' }} /> </Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse  " id="navbarSupportedContent">
      <ul className="navbar-nav  mb-lg-0  ">
        <li className="nav-item mx-2 ">
          <Link className="nav-link fs-5 fw-bold Dark-Blue  navLiMain " aria-current="page" to="/">الرئيسية</Link>
        </li> 
        <li className="nav-item mx-3">
          <Link className="nav-link fs-5 fw-bold Dark-Blue navLi" to="/BookNow">احجز الان</Link>
        </li>
        <li className="nav-item mx-2 ">
          <Link className="nav-link fs-5 fw-bold Dark-Blue navLi" to="/BookingRequests">طلبات الحجز</Link>
        </li>
      </ul>

      <ul className='d-flex align-items-center ms-5 mb-lg-0 me-auto'>
        <li className="nav-link ms-2"><Link to='/Login'><button className="btn btn-outline-Blue w-100 fw-bold">تسجيل الدخول</button></Link> </li>
        <li className="nav-link"><Link to='/Register'><button className="btn btn-Blue  w-100">انشاء حساب</button></Link></li>
      </ul>

    </div>
  </div>
</nav>
  </>
}
