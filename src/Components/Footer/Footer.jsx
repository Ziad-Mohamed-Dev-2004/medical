
import style from "./Footer.module.css";
import logo from '../../assets/logo.png';




export default function Footer() {
  return (
    <footer className={`${style.footer} text-white pt-5 pb-3`}>
      <div className="container">

        <div className="d-flex justify-content-between align-items-start flex-wrap" dir="rtl">

          {/* الجزء اليمين كله */}
          <div className="d-flex gap-3">

            {/* شفاء */}
            <div>
              <h6>شفاء</h6>
              <p>من نحن</p>
              <p>خدماتنا</p>
              <p>احجز الآن</p>
              <p>طلبات الحجز</p>
              <p>آراء العملاء</p>
            </div>

            {/* الدعم */}
            <div>
              <h6>الدعم</h6>
              <p>الشروط و الأحكام</p>
              <p>مركز المساعدة</p>
              <p>تواصل معنا</p>
              <p>الشؤون القانونية</p>
              <p>سياسة الخصوصية</p>
            </div>

            {/* تابعنا */}
            <div style={{ maxWidth: "220px" }}>
              <h6>
  تابعنا لمعرفة مواعيد الحجز<br />
  والخدمات الجديدة
</h6>
<div className={style.emailBox}>
  <input
    type="email"
    placeholder="ادخل بريدك الالكتروني"
    className={style.inputEmail}
  />

  <button className={style.sendBtn} type="button">
    ➤
  </button>
</div>




            </div>

          </div>

          {/* الجزء الشمال */}
          <div className="d-flex align-items-start" style={{ gap: "30px" }}>

            {/* البيانات */}
            
              <div>
              <p dir="ltr">
               <i className="bi bi-telephone-fill"></i> +1012 3456 789
             </p>

             <p dir="ltr">
                 <i className="bi bi-envelope-fill"></i> demo@gmail.com
             </p>

             <p dir="ltr">
                    <i className="bi bi-geo-alt-fill"></i> BANHA . EGYPT
              </p>
             </div> 
         
          

            {/* اللوجو */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <img
  src={logo}
  alt="logo"
  style={{
    width: "50px",
    height: "50px",
    borderRadius: "50%"
  }}
/>
              <p>Copyright © 2026</p>
              <p>All rights reserved</p>
              <div className="d-flex mt-2">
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