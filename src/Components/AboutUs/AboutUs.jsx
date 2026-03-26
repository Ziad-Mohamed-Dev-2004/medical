
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from "./AboutUs.module.css";
import { useEffect } from "react";

function App() {
  return (
    
<div className={styles.app} dir="rtl">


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
