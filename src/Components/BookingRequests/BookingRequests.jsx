import React, { useContext, useEffect, useState } from 'react'
import style from './BookingRequests.module.css'
import axios from 'axios';
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

export default function BookingRequests() {
 
  const [isExistRequesting, setisExistRequesting] = useState(false);
  const [bookingRequests, setBookingRequests] = useState([]);
    const {Token}=useContext(ContextAuthontaction);

async function getBookingRequests() {
 
  let{data}=await axios.get('https://medical-nest-back-end.vercel.app/booking', {
    headers: {
      Authorization: `Bearer ${Token}`
    }
  }).catch(error => {
    console.error('Error fetching booking requests:', error);
  });

  if (data.message=='Done' && data.data.bookings.length >0) {
    setisExistRequesting(true);
    setBookingRequests(data.data.bookings);
    console.log(data.data.bookings);
    
  } else {
    setisExistRequesting(false);
  }
}
useEffect(() => {

  
  getBookingRequests();

  
}, [])
  return <>
  <div className=" bg-white ">
    <div className={` container d-flex align-items-center justify-content-center min-vh-100 ${style.BookingRequests}`} style={{paddingTop:'50px'}}>
      
      <div className='row py-5 mt-5 w-100 g-4 z-1'>


     {   isExistRequesting ? <> 
     
{bookingRequests.map((Request) => {
  return (
    <div className='col-3' key={Request._id}>
      <div className={`py-4 px-1 rounded-4 ${style.borderCard} d-flex flex-column align-items-center justify-content-center gap-2`}>
        <h5 className='Gray fw-bold'>بيانات الطلب</h5>
        <h3 className='  '>{Request.hospital.name}</h3>

        <p className='primary-Blue m-0 fw-bold'>
          الاسم :  {Request.reservationDetails.patientName}
        </p>

        <p className='primary-Blue m-0 fw-bold'>
         رقم التليفون :   {Request.reservationDetails.phone}
        </p>

        <p className='primary-Blue m-0 fw-bold'>
         الحالة :  {Request.status}
        </p>

        <p className='primary-Blue m-0 fw-bold'>
          نوع الخدمة : {Request.service.name}
        </p>
      </div>
    </div>
  );
})}


         </> : <>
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