import React, { useContext, useEffect, useState } from 'react'
import './IncubatorDetails.module.css'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'
import lncubators from '../../assets/Incubators.png'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

export default function IncubatorDetails() {

  const { id } = useParams();
  const { Token } = useContext(ContextAuthontaction);

  const [hospital, setHospital] = useState(null);

  async function getIncubatorDetails() {

    try {

      const { data } = await axios.get(
        `https://medical-nest-back-end.vercel.app/childcare/${id}`,
        {
          headers: {
            Authorization: `Bearer ${Token}`
          }
        }
      );

      if (data.message === "Done") {
        setHospital(data.data.childcare);
      }

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getIncubatorDetails();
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

  const normalService = hospital.options?.find(
    (s) => s.type === "normal"
  );

  const nicuService = hospital.options?.find(
    (s) => s.type === "nicu"
  );

  return (
    <div className='bgAll min-vh-100 d-flex flex-column align-items-center justify-content-center py-5'>

      <div className="z-1 d-flex flex-column align-items-center justify-content-center gap-1 w-75">

        {/* Header */}
        <div className="mt-5 pt-5 mb-4 d-flex justify-content-center align-items-center gap-3">
          <img src={lncubators} alt="" />

          <h1 className="m-0 text-center primary-Blue fs-2 fw-bold">
            حضانات الأطفال
          </h1>
        </div>

        {/* Card */}
        <div className="borderCard py-4 px-3 rounded-4 d-flex flex-column align-items-center justify-content-center gap-3 w-75">

          {/* Name */}
          <h3>{hospital.hospitalName}</h3>

          {/* Address */}
          <h5 className='primary-Blue fw-normal'>
            العنوان : {hospital.address}
          </h5>

          {/* Services */}
          <div className="row w-100 mt-3">

            {/* Normal */}
            <div className="col-6">

              <h5 className="primary-Blue">
                👶 حضانات أطفال :

                {normalService?.available ? (
                  <span className='secondary-Green fw-bold ms-2'>
                    {normalService.capacity} متاح
                  </span>
                ) : (
                  <span className='text-danger fw-bold ms-2'>
                    غير متاح
                  </span>
                )}

              </h5>

              <div className="mt-3">

                <h5 className="primary-Blue fw-normal">
                  لحالات :
                </h5>

                <ul className='primary-Blue'>

                  {normalService?.description?.map((item, index) => (
                    <li key={index}>
                      <p className="m-0 fs-5">{item}</p>
                    </li>
                  ))}

                </ul>

              </div>
            </div>

            {/* NICU */}
            <div className="col-6">

              <h5 className="primary-Blue">
                🍼 العناية لحديثي الولادة (NICU) :

                {nicuService?.available ? (
                  <span className='secondary-Green fw-bold ms-2'>
                    {nicuService.capacity} متاح
                  </span>
                ) : (
                  <span className='text-danger fw-bold ms-2'>
                    غير متاح
                  </span>
                )}

              </h5>

              <div className="mt-3">

                <h5 className="primary-Blue fw-normal">
                  لحالات :
                </h5>

                <ul className='primary-Blue'>

                  {nicuService?.description?.map((item, index) => (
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
  to={`/BookIncubator/${hospital._id}`}
  state={hospital}
  className='rounded-4 px-5 py-3 mt-3 btn-Blue-card text-decoration-none'
>
  حجز
</Link>
      </div>
    </div>
  )
}