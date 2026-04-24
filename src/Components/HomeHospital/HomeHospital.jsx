import { useState, useRef, useEffect } from "react";
import styles from "./HomeHospital.module.css";
import { DateRange } from "react-date-range";
import videoSrc from '../../assets/vid.MOV';
import HospitaImage from "../../assets/بنها الجامعيه 1.png";
import BarChart from "../../assets/BarLineChart.png";
import Table from "../../assets/table.png";
import bgHomeHospital from "../../assets/bgHomeHospital.png";

export default function HomeHospital() {

  const [show, setShow] = useState(false);
  
  const [date, setDate] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const pickerRef = useRef();
  useEffect(() => {
  function handleClickOutside(e) {
    if (pickerRef.current && !pickerRef.current.contains(e.target)) {
      setShow(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  return (
    <>
      <div >
        {/* part1 */}
        <div  className='vh-100 d-flex flex-column align-items-center justify-content-center position-relative overflow-hidden'>
            {/* الفيديو كـ Background */}
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    zIndex: 0,
                  }}
                >
                  <source src={videoSrc} type="video/mp4" />
                </video>
          
                {/* طبقة داكنة فوق الفيديو عشان الكتابة تبان */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'rgba(0, 0, 0, 0.7)',
                    zIndex: 1,
                  }}
                />
          <div className="part1-home-hospital  d-flex flex-column align-items-center justify-content-center gap-5 w-100 p-5 mt-5 "style={{ zIndex: 2, position: 'relative' }}>

            <div className="d-flex justify-content-center align-items-center gap-4 mt-5 pt-4">
              <h1 className="text-white"> مستشفي بنها الجامعي </h1>
              <img src={HospitaImage} alt="Hospital" className="img-fluid" />
            </div>

            <div
              className="bg-white p-5 rounded-5 shadow-sm d-flex justify-content-center align-items-center flex-column position-relative"
              style={{ width: "67%" }}
            >
              <div className="d-flex justify-content-between align-items-center gap-5 mb-4 w-100">

                <h3> نبذة عامة للحجوزات </h3>

                {/* Date Input */}
                <div ref={pickerRef} style={{ position: "relative" }}>
                  <input
                    readOnly
                    onClick={() => setShow(!show)}
                    value={`${date[0].startDate.toLocaleDateString()} - ${date[0].endDate.toLocaleDateString()}`}
                    className="form-control"
                    style={{ cursor: "pointer", width: "250px" }}
                  />

                  {/* Calendar */}
                  {show && (
                    <div style={{ position: "absolute", top: "45px", zIndex: 1000 }}>
                      <DateRange
                        editableDateInputs={true}
                        onChange={(item) => setDate([item.selection])}
                        moveRangeOnFirstSelection={false}
                        ranges={date}
                      />
                    </div>
                  )}
                </div>

              </div>

              <div className="d-flex gap-5 w-100 justify-content-center align-items-center ">

                <div className=" bg-primary-Blue  p-3 rounded-4 d-flex flex-column align-items-center justify-content-center text-center" style={{ height: "210px", width: "28%" }}>
                  <h3 className="text-white fs-2"> اجمالي <br/> طلبات الحجز </h3>
                  <h3 className="Dark-Blue fs-1 fw-bold"> 25 </h3>
                </div>

                <div className="bg-secondary-Green  p-3 rounded-4 d-flex flex-column align-items-center justify-content-center" style={{ height: "210px" , width: "28%" }}>
                  <h3 className="text-white "> الحضانات</h3>
                  <h3 className="Dark-Green fw-bold "> 20 </h3>
                  <div className=" bg-Dark-Green-half rounded-4 w-100 p-2   d-flex flex-column align-items-around justify-content-center  gap-3 ">
                    <div className="d-flex justify-content-around ">
                      <h5 className="m-0"> 🍼اطفال</h5>
                      <h5 className="fw-bold fs-4 m-0">10</h5>
                    </div>
                    <div className="d-flex justify-content-around">
                      <h5 className="m-0">👶NICU </h5>
                      <h5 className="fw-bold fs-4 m-0">5</h5>
                    </div>
                  </div>
                </div>

                <div className=" bg-secondary-Green  p-3 rounded-4 d-flex flex-column align-items-center justify-content-center" style={{ height: "210px" , width: "28%" }}>
                  <h3 className="text-white  m-0"> العناية المركزة </h3>
                  <h3 className="Dark-Green fw-bold m-0 "> 5 </h3>
                  <div className=" bg-Dark-Green-half rounded-4 w-100 p-1  d-flex flex-column align-items-around justify-content-center gap-1 mt-1 ">
                    <div className="d-flex justify-content-around  align-items-center ">
                      <h5 className="m-0">🏥ICU</h5>
                      <h5 className="fw-bold fs-4 m-0">5</h5>
                    </div>
                    <div className="d-flex justify-content-around  align-items-center ">
                      <h5 className="m-0">❤️CCU</h5>
                      <h5 className="fw-bold fs-4 m-0">5</h5>
                    </div>
                    <div className="d-flex justify-content-around  align-items-center">
                      <h5 className="m-0">👶PICU</h5>
                      <h5 className="fw-bold fs-4 m-0">0</h5>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>



 {/* part2 */}
<div className="part2-home-hospital min-vh-100 p-5 d-flex flex-column align-items-center justify-content-center">
  <div className="rounded-5 bg-white w-100 border-Green p-5 d-flex flex-column align-items-center justify-content-center"
    style={{ backgroundImage: `url(${bgHomeHospital})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>

    <h4 className="Gray-50"> <i className="fa-solid fa-pen fs-5"></i> تعديل البيانات </h4>
    <h1 className="secondary-Green">الاماكن المتاحة</h1>

    <div className="d-flex justify-content-center gap-5 mt-5 w-100">

      {/* حضانات الأطفال */}
      <div className="d-flex flex-column gap-3" style={{ width: '38%' }}>
        <div className="border border-2 rounded-4 px-5 py-3" style={{ minHeight: '300px' }}>
          <h3 className="mb-3">حضانات الأطفال</h3>
          <div className="d-flex flex-column gap-3">
          <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
            <h5>🍼 حضانات أطفال</h5>
            <p className="m-0 fs-4 fw-bold secondary-Green">5</p>
          </div>
          <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
            <h5>👶 العناية لحديثي الولادة (NICU)</h5>
            <p className="m-0 fs-4 fw-bold secondary-Green">5</p>
          </div>
          </div>
        </div>

        <div className="bg-body-tertiary py-4 px-3 text-center border border-2 rounded-4  mx-auto mt-3 d-flex flex-column justify-content-center align-items-center gap-2 " style={{ minHeight: '160px' , width: '52%' }}>
          <h5 className="fw-bold">عدد الاسره الكلي للحضانات</h5>
          <div className="bg-white px-3 py-1 border border-2 rounded-4 d-flex align-items-center justify-content-center mt-1 w-100">
            <p className="primary-Blue fw-bold fs-3 m-0">55</p>
          </div>
        </div>

      </div>

      {/* عناية مركزة */}
      <div className="d-flex flex-column gap-3" style={{ width: '38%' }}>
        <div className="text-center  border border-2 rounded-4 px-5 py-3 " style={{ minHeight: '300px' }}>
          <h3 className="mb-3">عناية مركزة</h3>
          <div className="d-flex flex-column gap-3">
          <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small  ">
            <h5 className=" primary-Blue">🏥 عناية مركزة للكبار (ICU)</h5>
            <p className="m-0 fs-4 fw-bold secondary-Green">5</p>
          </div>
          <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
            <h5 className=" primary-Blue">❤️ عناية القلب (CCU)</h5>
            <p className="m-0 fs-4 fw-bold secondary-Green">2</p>
          </div>
          <div className="d-flex justify-content-between align-items-center border border-1 rounded-4 py-2 px-3 box-shadow-Blue-small">
            <h5 className=" primary-Blue">👶 عناية أطفال (PICU)</h5>
            <p className="m-0 fs-4 fw-bold secondary-Green">1</p>
          </div>
          </div>
        </div>

        <div className="bg-body-tertiary py-4 px-3 text-center border border-2 rounded-4 w-50 mx-auto mt-3 d-flex flex-column justify-content-center align-items-center gap-2  " style={{ minHeight: '160px' , width: '52%'}}>
          <h5 className="fw-bold">عدد الاسره الكلي للعناية</h5>
          <div className="bg-white px-3 py-1 border border-2 rounded-4 d-flex align-items-center justify-content-center mt-1 w-100">
            <p className="primary-Blue fw-bold fs-3 m-0">55</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</div>




{/* part3 */}
<div className="part3-home-hospital  p-5 d-flex flex-column align-items-center justify-content-center">
  
  <div className=" rounded-5 bg-white w-100 border-Green p-5 d-flex align-items-center justify-content-center gap-5 text-center">

    <div className="d-flex flex-column align-items-center justify-content-center text-center">
      <div className="bg-primary-Blue rounded-5 px-3 py-2 d-flex align-items-center justify-content-center">
        <p className="text-white m-0">اشغال الاقسام الحالي</p>
      </div>

      <div className="mt-5 pt-2">
        <img src={Table} alt="" className="w-100" />
      </div>
    </div>

    <div className="d-flex flex-column align-items-center justify-content-center text-center">
      <div className="bg-primary-Blue rounded-5 px-3 py-2 d-flex align-items-center justify-content-center">
        <p className="text-white m-0">الحجوزات الاسبوعية</p>
      </div>

      <div>
        <img src={BarChart} alt="" className="w-100" />
      </div>
    </div>

  </div>
</div>
      </div>
    </>
  );
}