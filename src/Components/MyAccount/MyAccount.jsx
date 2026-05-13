import React, { useState ,useEffect, useContext } from 'react'
import style from './MyAccount.module.css'
import profileimg from '../../assets/profileimg.png'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
export default function MyAccount() {

const navigate = useNavigate();

const { setUserData,UserData, Token, Logout } = useContext(ContextAuthontaction);

    if (UserData === null) {
    return (
      <div className="d-flex justify-content-center min-vh-100 align-items-center">
        <div className="spinner-border primary-Blue" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
  return <>
       <div className={`${style.MyAccount} min-vh-100  `} style={{paddingTop:'135px', paddingBottom:'130px'}}>
        
        <div className='container text-center z-1 position-relative '>
          <h1 className='secondary-Green mb-4'>حسابي</h1>
          <div className={`row  mx-auto g-0 p-3  ${style.borderCard} rounded-4 `}>
             <div className={`col-5   border-3 ${style.borderStartBlue} d-flex flex-column align-items-center justify-content-center p-3  `}>
              <img src={profileimg} className=' rounded-circle img-fluid ' alt=""style={{width:'150px', height:'150px'}}/>
              <h3 className='primary-Blue'>{UserData?.username}</h3>
              <h3 className='Gray'>{UserData?.address}</h3>
                  <button   onClick={() => {
                                Logout();
                                navigate("/Login");
                            }} className="btn btn-danger mt-2">
                        Logout
                     </button>
             </div>
             <div className="col-7  p-3 ">

              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4 mb-3`} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h4 className='fw-bold mt-3'>رقم التليفون : </h4>
                <p className='fs-4 fw-bold primary-Blue' >{UserData?.phone}</p>
              </div>
              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4 mb-3`} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h4 className='fw-bold mt-3'>البريد الإلكتروني :</h4>
                <p className='fs-4 fw-bold primary-Blue'>{UserData?.email}</p>
              </div>
              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4`} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h4 className='fw-bold mt-3'>الرقم السري  </h4>
                <p className='fs-4 fw-bold primary-Blue' > {UserData?.password} </p>
              </div>

             </div>

          </div>
        </div>


       </div>
  </> 
    
  
}
