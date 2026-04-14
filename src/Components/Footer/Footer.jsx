
import style from "./Footer.module.css";
import logo from '../../assets/logo.png';
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className={`${style.footer} text-white`}>
      <div className="container">

        <div className="d-flex justify-content-between align-items-start flex-wrap" dir="rtl">

          <div className="d-flex" style={{ gap: "30px", width: "521px", height: "248px" }}>

            <div className={style.shifa}>
              <h6>شفاء</h6>

              <div className={style.items}>
                
               <Link to="/AboutUs" className=" text-decoration-none text-white"> <p>من نحن</p></Link>
                <Link to="/OurServices" className=" text-decoration-none text-white"> <p>خدماتنا</p></Link>
                <Link to="/BookNow" className=" text-decoration-none text-white"> <p>احجز الآن</p></Link>
                <Link to="/BookingRequests" className=" text-decoration-none text-white"> <p>طلبات الحجز</p></Link>
                <Link to="/Testimonials" className=" text-decoration-none text-white"> <p>آراء العملاء</p></Link>
              </div>
            </div>

            <div className={style.support}>
              <h6 className={style.title}>الدعم</h6>

              <div className={style.items}>
                <Link to="/TermsAndConditions" className=" text-decoration-none text-white"> <p>الشروط و الأحكام</p></Link>
                <Link to="/HelpCenter" className=" text-decoration-none text-white"> <p>مركز المساعدة</p></Link>
                <Link to="/ContactUs" className=" text-decoration-none text-white"> <p>تواصل معنا</p></Link>
                <Link to="/LegalAffairs" className=" text-decoration-none text-white"> <p>الشؤون القانونية</p></Link>
                <Link to="/PrivacyPolicy" className=" text-decoration-none text-white"> <p>سياسة الخصوصية</p></Link>
              </div>
            </div>

            <div style={{ width: "255px", height: "56px", textAlign: "center" }}>

              <h6>
                تابعنا لمعرفة مواعيد الحجز<br />
                والخدمات الجديدة
              </h6>

              <div style={{ marginBottom: "24px" }}></div>

              <div className={style.emailBox}>
                <input
                  type="email"
                  placeholder="ادخل بريدك الالكتروني"
                  className={style.inputEmail}
                />
                <button className={style.sendBtn}>
                  <i className="bi bi-send-fill"></i>
                </button>
              </div>

            </div>

          </div>

          <div className="d-flex align-items-start" style={{ gap: "20px", minWidth: "159px", opacity: 1 }}>

            <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "30px" }}>
              <p dir="ltr"><i className="bi bi-telephone-fill"></i> +1012 3456 789</p>
              <p dir="ltr"><i className="bi bi-envelope-fill"></i> demo@gmail.com</p>
              <p dir="ltr"><i className="bi bi-geo-alt-fill"></i> BANHA . EGYPT</p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>

              <img
                src={logo}
                alt="logo"
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  opacity: 1,
                  marginBottom: "16px"
                }}
              />

              <div style={{
                width: "159px",
                height: "40px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                opacity: 1,
                marginBottom: "20px"
              }}>
                <p>Copyright © 2026</p>
                <p>All rights reserved</p>
              </div>

              <div className="d-flex" style={{ gap: "16px", width: "128px", height: "32px", justifyContent: "center" }}>
                <i className={`bi bi-youtube ${style.icon}`}></i>
                <i className={`bi bi-twitter ${style.icon}`}></i>
                <i className={`bi bi-instagram ${style.icon}`}></i>
              </div>

            </div>

          </div>

        </div>

      </div>
    </footer>
  );
}