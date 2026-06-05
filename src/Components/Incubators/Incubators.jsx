import React, { useContext, useEffect, useState } from 'react'
import style from './Incubators.module.css'
import { Link } from 'react-router-dom'
import axios from 'axios'
import Incubator from '../../assets/Incubators.png'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import { ContextUser } from "../ContextAPI/ContextUser";

export default function Incubators() {

  const { Token } = useContext(ContextAuthontaction);
  const { servicesIncubators, setServicesIncubators } = useContext(ContextUser);
   
  const [loading, setLoading] = useState(true);
  async function getIncubators() {
    try {
     

      let { data } = await axios.get(
        'https://medical-nest-back-end.vercel.app/childcare',
        {
          headers: {
            Authorization: `Bearer ${Token}`,
          },
        }
      );

      if (data.message === 'Done') {
        setServicesIncubators(data.data.childcare  || []);
      }

    } catch (error) {
      console.log(error);
    }
    finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getIncubators()
  }, []);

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
    <div className="bg-white">
      <div className={`container d-flex flex-column align-items-center justify-content-center min-vh-100 bgAll`} style={{ paddingTop: '60px' }}>

        {/* Header */}
        <div className="mt-5 pt-5 mb-4 z-1 d-flex justify-content-center align-items-center gap-3">
          <img src={Incubator} alt="" />
          <h1 className="m-0 text-center primary-Blue fs-2 fw-bold">
            حضانات الأطفال
          </h1>
        </div>

        {/* Cards */}
<div className='row pb-5 pt-3 w-100 g-4 z-1'>

  {servicesIncubators?.map((hospital) => {

    const normalService = hospital.options?.find(
      (s) => s.type === "normal"
    );

    const nicuService = hospital.options?.find(
      (s) => s.type === "nicu"
    );

    return (
      <div className='col-3 d-flex' key={hospital._id}>

        <div
          className='pt-3 pb-2 px-3 rounded-4 borderCard d-flex flex-column justify-content-between align-items-center gap-3 card w-100'
          style={{ overflow: "hidden" }}
        >

          {/* Name */}
          <h3
            className='mt-2 text-center'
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

          {/* Address */}
          <h5
            className='primary-Blue m-0 fs-5 text-center'
            style={{
              display: "-webkit-box",
              WebkitLineClamp: 1,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              textOverflow: "ellipsis",
              minHeight: "24px",
            }}
          >
            العنوان : {hospital.address}
          </h5>

          {/* Normal Incubators */}
          <h5 className='primary-Blue m-0 fw-normal text-center'>
            👶 حضانات أطفال :
            {normalService?.available ? (
              <span className='secondary-Green fs-5 fw-bold'>
                {normalService.capacity} متاح
              </span>
            ) : (
              <span className='text-danger fs-5 fw-bold'>
                غير متاح
              </span>
            )}
          </h5>

          {/* NICU */}
          <h5 className='primary-Blue m-0 fw-normal text-center'>
            🍼 حديثي الولادة (NICU) :
            {nicuService?.available ? (
              <span className='secondary-Green fs-5 fw-bold'>
                {nicuService.capacity} متاح
              </span>
            ) : (
              <span className='text-danger fs-5 fw-bold'>
                غير متاح
              </span>
            )}
          </h5>

          {/* Button */}
             <Link
               to={`/incubatorDetails/${hospital._id}`}
               className='w-100 rounded-4 px-3 py-2 border-0 btn-Blue-card text-center text-decoration-none link'
             >
               تفاصيل
             </Link>

        </div>
      </div>
    );
  })}

</div>
      </div>
    </div>
  )
}