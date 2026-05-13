import React, { useContext, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import Incubators from '../../assets/Incubators.png'
import { useFormik } from 'formik'
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import { ContextUser } from "../ContextAPI/ContextUser";

export default function BookIncubator() {

  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const hospital = location.state;

  const { Token } = useContext(ContextAuthontaction);
  const { setConfirmationData } = useContext(ContextUser);
  const [Error, setError] = useState(null)
  const [loading, setLoading] = useState(false);

  async function submitBooking(values) {

    try {

      setLoading(true);

      const { data } = await axios.post(
        `https://medical-nest-back-end.vercel.app/childcare/${id}/book`,
        {
          childName: values.patientName,
          phone: values.phone,
          condition: values.medicalCondition,
          type: values.typeICB
        },
        {
          headers: {
            Authorization: `Bearer ${Token}`
          }
        }
      );

     

      if (data.status === 200) {

        navigate("/ConfirmBookingIcb");
        setConfirmationData(data.data.order);

      }

    } catch (error) {
      console.log(error);
       setError( error.response?.data?.error_message || "حدث خطأ")
    } finally {
      setLoading(false);
    }
  }

  const formik = useFormik({

    initialValues: {
      typeICB: '',
      patientName: '',
      phone: '',
      medicalCondition: ''
    },

    onSubmit: submitBooking

  });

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

            <img src={Incubators} alt="" />

            <h1 className="m-0 text-center primary-Blue fs-2 fw-bold">
              حضانات أطفال
            </h1>

          </div>

          {/* Form */}
          <form
            onSubmit={formik.handleSubmit}
            className="d-flex flex-column align-items-center justify-content-center gap-3 w-100"
          >

            <div
              className="borderCard py-4 px-3 rounded-4 d-flex flex-column align-items-center justify-content-center gap-3"
              style={{ width: '60%' }}
            >

              <h3>{hospital?.hospitalName}</h3>

              {/* Radio Buttons */}
              <div className="d-flex flex-column justify-content-center align-items-start gap-3 w-100 mb-3">

                <div className="fs-5">

                  <input
                    type="radio"
                    name="typeICB"
                    id="normal"
                    value="normal"
                    onChange={formik.handleChange}
                    className="form-check-input me-2"
                  />

                  <label className="me-3" htmlFor="normal">
                    👶 حضانات أطفال
                  </label>

                </div>

                <div className="fs-5">

                  <input
                    type="radio"
                    name="typeICB"
                    id="nicu"
                    value="nicu"
                    onChange={formik.handleChange}
                    className="form-check-input me-2"
                  />

                  <label className="me-3" htmlFor="nicu">
                    🍼 العناية لحديثي الولادة (NICU)
                  </label>

                </div>

              </div>

              {/* Inputs */}
              <input
                type="text"
                name="patientName"
                value={formik.values.patientName}
                onChange={formik.handleChange}
                className='form-control border-Green py-3 bg-transparent'
                placeholder='اسم المريض'
              />

              <input
                type="text"
                name="phone"
                value={formik.values.phone}
                onChange={formik.handleChange}
                className='form-control border-Green py-3 bg-transparent'
                placeholder='رقم التليفون'
              />

              <textarea
                name="medicalCondition"
                value={formik.values.medicalCondition}
                onChange={formik.handleChange}
                className='form-control border-Green pb-4 pt-3 bg-transparent'
                placeholder='الحالة الطبية'
              />

            </div>

            {/* Submit */}
            <button
              type='submit'
              disabled={loading}
              className='rounded-4 px-4 py-3 mt-3 border-0 btn-Blue-card text-center link fs-4 fw-bold'
              style={{ width: '20%' }}
            >

              {loading ? "جاري الحجز..." : "تأكيد الحجز"}

            </button>

            <div className="text-danger">
              {Error}
            </div>

          </form>

        </div>

      </div>
    </>
  )
}