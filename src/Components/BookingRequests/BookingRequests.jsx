import React, { useEffect, useState } from 'react'
import style from './BookingRequests.module.css'
import axios from 'axios';
export default function BookingRequests() {
  
  const [isExistRequesting, setisExistRequesting] = useState(false);
  const [bookingRequests, setBookingRequests] = useState([]);
  const token = JSON.stringify(localStorage.getItem('userToken')  ) ;

async function getBookingRequests() {
 
  let{data}=await axios.get('https://medical-nest-back-end.vercel.app/booking', {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }).catch(error => {
    console.error('Error fetching booking requests:', error);
  });

  if (data && data.data && data.data.length > 0) {
    setisExistRequesting(true);
    setBookingRequests(data.data);
  } else {
    setisExistRequesting(false);
  }
}
useEffect(() => {
  console.log(token);
  
  getBookingRequests();
  console.log(bookingRequests);
  
}, [])
  return <>
  <div className=" bg-white ">
    <div className={` container d-flex align-items-center justify-content-center min-vh-100 ${style.BookingRequests}`} style={{paddingTop:'50px'}}>
      
      <div className='row py-5 mt-5 w-100 g-4 z-1'>


     {   isExistRequesting ? <>  <div className='col-3  '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center `}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
        </div>
        <div className='col-3  '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center `}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
        </div>
        <div className='col-3  '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center `}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
        </div>
        <div className='col-3  '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center `}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
        </div>
        <div className='col-3  '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center `}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
        </div>
        <div className='col-3  '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center `}>
            <h5 className='Gray fw-bold '>بيانات الطلب</h5>
            <h3 className='mt-2 mb-3 fw-bold'>مستشفي بنها الجامعي</h3>
            <p className='primary-Blue m-0 fw-bold'>اسم الطفل</p>
            <p className='primary-Blue m-0 fw-bold'>رقم التليفون</p>
            <p className='primary-Blue m-0 fw-bold'>الحاله</p>
            <p className='primary-Blue m-0 fw-bold'>نوع الخدمة : حضانات اطفال</p>
          </div>
        </div>  </> : <>
          <div className='col-12 d-flex flex-column align-items-center justify-content-center '>
          <div className={` py-5 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center w-50 `}>
            <i className="fa-solid fa-circle-exclamation fa-4x primary-Blue mb-5"></i>
            <h3 className='Gray fw-bold '>لا يوجد طلبات حاليًا</h3>
          </div>
        </div>
        </>
        }





        
      </div>
    </div>
    </div>
  </>
}