import React, { useContext, useEffect, useState } from 'react'
import './ICUDetails.module.css'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import IntensiveCare from '../../assets/IntensiveCare.png'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

export default function ICUDetails() {

  const { id } = useParams();
  const { Token } = useContext(ContextAuthontaction);

  const [hospital, setHospital] = useState(null);

  async function getICUDetails() {

    try {

      const { data } = await axios.get(
        `https://medical-nest-back-end.vercel.app/healthcare/${id}`,
        {
          headers: {
            Authorization: `Bearer ${Token}`
          }
        }
      );

      if (data.message === "Done") {
        setHospital(data.data.healthcare);
      }

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getICUDetails();
  }, []);

  if (!hospital) {
        return (
      <div class="d-flex justify-content-center min-vh-100 align-items-center">
        <div class="spinner-border primary-Blue" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const icuService = hospital.options?.find(
    (s) => s.type === "icu"
  );

  const ccuService = hospital.options?.find(
    (s) => s.type === "ccu"
  );

  const picuService = hospital.options?.find(
    (s) => s.type === "picu"
  );

  return (
    <>
      <div className='bgAll min-vh-100 d-flex flex-column align-items-center justify-content-center py-5'>

        <div
          className="z-1 d-flex flex-column align-items-center justify-content-center gap-1 w-75"
          style={{ position: 'relative' }}
        >

          {/* Header */}
          <div
            className="mt-5 pt-5 mb-4 d-flex justify-content-center align-items-center gap-3"
            style={{ position: 'relative' }}
          >
            <img src={IntensiveCare} alt="" />

            <h1 className="m-0 text-center primary-Blue fs-2 fw-bold">
              عناية مركزة
            </h1>
          </div>

          {/* Card */}
          <div className="borderCard py-4 px-3 rounded-4 d-flex flex-column align-items-center justify-content-center gap-1 w-75">

            {/* Name */}
            <h3>{hospital.hospitalName}</h3>

            {/* Info */}
            <div className="d-flex flex-column align-items-start justify-content-center gap-3 w-100">

              <h5 className='primary-Blue m-0 fs-5 fw-normal'>
                عنوان المستشفى : {hospital.city} - {hospital.address}
              </h5>

              <h5 className='primary-Blue m-0 fs-5 fw-normal'>
                رقم التليفون : {hospital.phone || "غير متوفر"}
              </h5>

            </div>

            {/* Services */}
            <div className="row align-items-start justify-content-between w-100 mt-3">

              {/* ICU + CCU */}
              <div className="col-6 d-flex flex-column align-items-start justify-content-center gap-4">

                <h5 className="primary-Blue m-0 fs-5 fw-normal">

                  🏥 عناية مركزة للكبار (ICU) :

                  {icuService?.available ? (
                    <span className='secondary-Green fw-bold'>
                      {" "} {icuService.capacity} سرير
                    </span>
                  ) : (
                    <span className='text-danger fw-bold'>
                      {" "} غير متاح
                    </span>
                  )}

                </h5>

                <h5 className="primary-Blue m-0 fs-5 fw-normal">

                  ❤️ عناية القلب (CCU) :

                  {ccuService?.available ? (
                    <span className='secondary-Green fw-bold'>
                      {" "} {ccuService.capacity} سرير
                    </span>
                  ) : (
                    <span className='text-danger fw-bold'>
                      {" "} غير متاح
                    </span>
                  )}

                </h5>

              </div>

              {/* PICU */}
              <div className="col-6 d-flex flex-column align-items-start justify-content-center gap-1">

                <h5 className="primary-Blue m-0 fs-5 fw-normal">

                  👶 عناية أطفال (PICU) :

                  {picuService?.available ? (
                    <span className='secondary-Green fw-bold'>
                      {" "} {picuService.capacity} سرير
                    </span>
                  ) : (
                    <span className='text-danger fw-bold'>
                      {" "} غير متاح
                    </span>
                  )}

                </h5>

                <div>

                  <h5 className="primary-Blue fw-normal">
                    لحالات :
                  </h5>

                  <ul className='primary-Blue'>

                    {picuService?.description?.map((item, index) => (
                      <li key={index}>
                        <p className="m-0 fs-5">{item}</p>
                      </li>
                    ))}

                  </ul>

                </div>

              </div>

            </div>

          </div>

          {/* Button */}
          <Link
            to={`/BookICU/${hospital._id}`}
            state={hospital}
            className='rounded-4 px-5 py-3 mt-3 border-0 btn-Blue-card text-center text-decoration-none link fs-4 fw-bold'
            style={{ width: '20%' }}
          >
            حجز
          </Link>

        </div>

      </div>
    </>
  )
}