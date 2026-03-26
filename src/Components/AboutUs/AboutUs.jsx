
import 'bootstrap/dist/css/bootstrap.min.css';
import "./AboutUs.module.css";
import { useEffect } from "react";

function App() {
useEffect(() => {
    document.body.dir = "rtl";
  }, []);

  return (
<div className="app">

    <nav className="navbar navbar-expand-lg shadow-sm bg-white">
        <div className="container d-flex justify-content-between align-items-center">

            {/* Logo يمين */}
            <a className="navbar-brand fw-bold logo " href="#">
                شفاء
            </a>

            {/* Links في النص */}
            <div className="d-flex gap-3 ">
                <a href="#" className="nav-link">الرئيسية</a>
                <a href="#" className="nav-link">احجز الآن</a>
                <a href="#" className="nav-link">طلبات الحجز</a>
            </div>

            {/* User شمال */}
            <div className="d-flex align-items-center gap-2 ">
                <img src="https://via.placeholder.com/40"
                     alt="user"
                     className="rounded-circle" />
                <div className="text-end">
                    <div className="fw-bold">علي عماد</div>
                    <small className="text-muted">الفلل بنها القليوبية</small>
                    <div>👤</div>
                </div>
            </div>

        </div>
    </nav>

    <div className="container d-flex justify-content-center">
        <div className="main-card text-center mt-5 p-4">
            <h3 className="fw-bold text-primary">شفاء</h3>

            <h5 className="text-success my-3">
                رعاية طبية آمنة... لأن صحة أحبائك أولويتنا
            </h5>

            <p className="text-muted">
                شفاء منصة رقمية متخصصة تربطك بمقدمي الرعاية الصحية، لتساعدك في العثور على الحضانات،
                العنايات المركزة، والطاقم الطبي المتاح بسهولة وسرعة. نوفر لك إمكانية معرفة الأماكن المتوفرة والاطلاع على التفاصيل واختيار الرعاية المناسبة في الوقت الذي تحتاجه
            </p>
        </div>
    </div>
</div>



  );
}

export default App;
