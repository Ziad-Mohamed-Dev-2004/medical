import { Link, Outlet, useLocation } from "react-router-dom";
import bgicon from "../../assets/icons.png";
import "./Register.module.css";
export default function Register() {
  const location = useLocation();
  const isNurse = location.pathname.includes("Nurse");

  return <>
    <div className="  "
      style={{
        backgroundImage: `url(${bgicon})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "200vh",
        borderBottom: "2px solid #70B44F",
      }}
       
     
    >
      <div className="container">
        <div
          className="row align-items-end justify-content-center pb-5"
          style={{ paddingTop: "125px" }}
        >
          <div className="col-5 bg-light text-center rounded-4 px-5 py-3 mt-5">
            

            {/* Tabs */}
            <div className="mx-auto bg-Gray rounded-3 p-1 mb-4 d-flex justify-content-center">
              <Link
                className={`w-50 rounded-2 text-decoration-none fs-5 fw-bold py-1 ${
                  !isNurse
                    ? "bg-primary-Blue text-white"
                    : "bg-light primary-Blue"
                }`}
                to="/Register/Patient"
              >
                مريض
              </Link>

              <Link
                className={`w-50 rounded-2 text-decoration-none fs-5 fw-bold py-1 ${
                  isNurse
                    ? "bg-primary-Blue text-white"
                    : "bg-light primary-Blue"
                }`}
                to="/Register/Nurse"
              >
                ممرض
              </Link>
            </div>

            <Outlet />
          </div>
        </div>
      </div>
    </div>
 </>
}
