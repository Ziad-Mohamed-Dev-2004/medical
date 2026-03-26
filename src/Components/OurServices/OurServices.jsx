import 'bootstrap/dist/css/bootstrap.min.css';
import style from './OurServices.module.css';

export default function OurServices() {
  return <>
      <div className={style.app} dir="rtl">

        

        {/* الكارد */}
        <div className="container d-flex justify-content-center ">
          <div className={`${style.card} p-4 text-center shadow-sm`} style={{ width: "600px" }}>

            <h4 className="fw-bold mb-3 text-end">خدمات رعاية طبية متكاملة</h4>

            <p className="text-muted mb-4 text-end">
              نوفر مجموعة متنوعة من خدمات الرعاية الصحية التي تشمل:
            </p>

            <div className="row align-items-center">

              {/* ليستة */}
              <div className="col-md-6 text-end">
                <ul className="list-unstyled m-0 p-0 w-100">
                  <li className="mb-2">• حجز حضانات الأطفال</li>
                  <li className="mb-2">• حجز عنايات مركزة</li>
                  <li className="mb-2">• خدمات التمريض المنزلي</li>
                  <li className="mb-2">• رعاية كبار السن</li>
                  <li className="mb-2">• متابعة الحالات بعد العمليات</li>
                  <li className="mb-2">• توفير طاقم رعاية متخصص</li>
                </ul>
              </div>

              {/* الصورة */}
              <div className="col-md-6 text-center">
                <img
                  src="https://via.placeholder.com/250"
                  alt="medical"
                  className="img-fluid"
                />
              </div>

            </div>

            <p className="mt-4">
              هدفنا هو تقديم رعاية إنسانية ومهنية في نفس الوقت
            </p>

          </div>
        </div>

      </div>
    </>
  
}