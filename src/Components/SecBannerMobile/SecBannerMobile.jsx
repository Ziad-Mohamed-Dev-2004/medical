import React from "react";
import "./SecBannerMobile.module.css";
import banner from "../../assets/PannerMobile.png";
import logo from "../../assets/logoNav.png";

export default function SecBannerMobile() {
  return (
    <>
      <div
        className="row bg-secondary-Green justify-content-center align-items-center flex-nowrap px-5 mt-5 "
        style={{ minHeight: "50vh" }}
      >

        <div className="col-6 d-flex flex-column justify-content-center align-items-center">

          <div className="row justify-content-center align-items-center">

            <div className="col-auto text-center">
              <h2 className="text-light fs-1 text-nowrap fw-bolder">
                <span className="primary-Blue">حمل تطبيق</span> MedicalNest
              </h2>
            </div>

            <div
              className="col-auto rounded-circle bg-light d-flex justify-content-center align-items-center"
              style={{ height: "135px", width: "135px" }}
            >
              <img src={logo} alt="Logo" className="w-100 h-100" />
            </div>

          </div>

          <div className="row justify-content-center align-items-center mt-3 w-100 gap-3">
            <button className="col-5 rounded-3 border-0 bg-Dark-Blue py-2 text-light fs-4 fw-bold">Get it on ios <i className="fa-brands fa-apple"></i></button>
            <button className="col-5 rounded-3 border-0 bg-Dark-Blue py-2 text-light fs-4 fw-bold"> Get it on android <i className="fa-brands fa-google-play"></i></button>
          </div>

        </div>

        <div className="col-6 d-flex justify-content-start align-items-end" style={{ height: "50vh" }}>
          <img
            src={banner}
            alt="banner"
            style={{ height: "150%", objectFit: "contain", marginBottom: "-1px" }}
          />
        </div>

      </div>
    </>
  );
}
