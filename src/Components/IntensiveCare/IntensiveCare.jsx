import React, { useContext } from 'react'
import style from './IntensiveCare.module.css'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import Intensive from '../../assets/IntensiveCare.png'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import { ContextUser } from "../ContextAPI/ContextUser";

export default function IntensiveCare() {

    const {Token}=useContext(ContextAuthontaction);
    const { servicesIntensiveCare, setServicesIntensiveCare } = useContext(ContextUser);
    const [loading, setLoading] = useState(true);
    
    async function getIntensiveCare() {

  try {
  

    let { data } = await axios.get('https://medical-nest-back-end.vercel.app/healthcare', {
      headers: { 
        Authorization: `Bearer ${Token}` 
      }
    });

        if (data.message === 'Done') {
        setServicesIntensiveCare(data.data.healthcare || []);
      }
     console.log(Token);
     
  } catch (error) {
    console.log(error);
  }
  finally {
    setLoading(false);
  }
}

useEffect(()=>{
getIntensiveCare()
},[])
    if (loading) {
    return (
      <div className="d-flex justify-content-center min-vh-100 align-items-center">
        <div className="spinner-border primary-Blue" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }
 return (
  <>
    <div className="bg-white">
      <div
        className={`container d-flex flex-column align-items-center justify-content-center min-vh-100 ${style.BookingRequests}`}
        style={{ paddingTop: "60px" }}
      >
        {/* العنوان */}
        <div
          className="mt-5 pt-5 mb-4 z-1 d-flex justify-content-center align-items-center gap-3"
          style={{ position: "relative" }}
        >
          <img src={Intensive} alt="Intensive Care" />
          <h1 className="m-0 text-center primary-Blue fs-2 fw-bold">
            عناية مركزة
          </h1>
        </div>

        {/* Cards */}
<div className="row pb-5 pt-3 w-100 g-4 z-1">

  {servicesIntensiveCare?.map((hospital) => (

    <div className="col-12 col-md-6 col-lg-4" key={hospital._id}>

      <div
        className="pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column align-items-center justify-content-center gap-3 card"
        style={{ overflow: "hidden" }}
      >

        {/* اسم المستشفى */}
        <h3
          className="mt-2 m-0 text-center"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minHeight: "40px",
          }}
        >
          {hospital.hospitalName}
        </h3>

        {/* العنوان */}
        <h5
          className="primary-Blue m-0 fs-6 text-center"
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minHeight: "24px",
          }}
        >
          العنوان: {hospital.city} - {hospital.address}
        </h5>

        {/* الخدمات */}
        <div className="d-flex flex-column align-items-center justify-content-center gap-3 w-100">

          {hospital.options?.map((service, index) => (

            <h6
              key={index}
              className="primary-Blue m-0 fw-normal"
            >
              {service.icon} {service.title} :{" "}

              {service.available ? (
                <span className="secondary-Green fs-5 fw-bold">
                  {service.capacity} متاح
                </span>
              ) : (
                <span className="text-danger fs-5 fw-bold">
                  غير متاح
                </span>
              )}

            </h6>

          ))}

        </div>

        {/* زر التفاصيل */}
        <Link
          to={`/ICUDetails/${hospital._id}`}
          state={hospital}
          className="w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link"
        >
          تفاصيل
        </Link>

      </div>
    </div>

  ))}

</div>
      </div>
    </div>
  </>
);
}
