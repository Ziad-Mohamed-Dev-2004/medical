import React from 'react'
import './HomeHospital.module.css'
import HospitaImage from '../../assets/بنها الجامعيه 1.png';
export default function HomeHospital() {
  return <>
    <div className=''>
      {/* part1 */}

      <div className="part1-home-hospital min-vh-100 bg-Gray d-flex flex-column align-items-center justify-content-center gap-5 p-5">

        <div className="d-flex justify-content-center align-items-center  gap-4 ">
        
        <h1> مستشفي بنها الجامعي </h1>
        <img src={HospitaImage} alt="Hospital" className='img-fluid' />
        </div>

        <div className=" bg-white p-5 rounded-4 shadow-sm d-flex justify-content-center align-items-center flex-column" style={{width:'80%'}}>
         <div className="d-flex justify-content-between align-items-center gap-5 mb-4">
          <h3 className=''> نبذة عامة عن الحجوزات </h3>
          <input type="text" className='bg-danger' />
         </div>
         <div className="row gap-5 bg-warning w-100  justify-content-center align-items-center ">

          <div className=" col-3 bg-primary-Blue text-white p-3 rounded-4 text-center">
            <h3 className=""> اجمالي طلبات الحجز </h3>
            <h3 className=""> 25 </h3>
          </div>

          <div className=" col-3 bg-secondary-Green text-white p-3 rounded-4 d-flex flex-column align-items-center justify-content-center ">
            <h3 className=""> الحضانات</h3>
            <h3 className=""> 20 </h3>
            <div className="">
              <div className="d-flex justify-content-around align-items-center ">
                <h3>اطفال</h3>
                <h3>10</h3>
              </div>
              <div className="d-flex justify-content-around align-items-center">
                <h3>NICU</h3>
                <h3>5</h3>
              </div>
            </div>
          </div>

          <div className=" col-3 bg-secondary-Green  text-white p-3 rounded-4 d-flex flex-column align-items-center justify-content-center">
            <h3 className=""> العناية المركزة </h3>
            <h3 className=""> 5 </h3>
          <div className="">
              <div className="d-flex justify-content-around align-items-center ">
                <h3>ICU</h3>
                <h3>5</h3>
              </div>
              <div className="d-flex justify-content-around align-items-center">
                <h3>CCU</h3>
                <h3>3</h3>
              </div>
              <div className="d-flex justify-content-around align-items-center">
                <h3>PICU</h3>
                <h3>0</h3>
              </div>
            </div>
          </div>

         </div>
        </div>
        
      </div>

      {/* part2 */}
      <div className="part2-home-hospital"></div>
      {/* part3 */}
      <div className="part3-home-hospital"></div>
    </div>
  </>
}
