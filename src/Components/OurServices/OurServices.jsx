import 'bootstrap/dist/css/bootstrap.min.css';
import style from './OurServices.module.css';

export default function OurServices() {
  return (
    <>
      <div className={style.app} dir="rtl">

        {/* Navbar */}
        <nav className={`${style.navbar} navbar navbar-expand-lg shadow-sm px-4`}>
          <div className="container d-flex justify-content-between align-items-center">

            {/* اليوزر */}
            <div className="d-flex align-items-center gap-2">
              <img
                src="https://via.placeholder.com/40"
                alt="user"
                className="rounded-circle"
              />
              <div className="text-end">
                <div className="fw-bold">علي عماد</div>
                <small className="text-muted">الفلل بنها القليوبية</small>
              </div>
            </div>

            {/* اللينكات */}
            <div className="d-flex gap-4">
              <a href="#" className={style['nav-link']}>الرئيسية</a>
              <a href="#" className={style['nav-link']}>احجز الآن</a>
              <a href="#" className={style['nav-link']}>طلبات الحجز</a>
            </div>

            {/* اللوجو */}
            <a className={`${style['navbar-brand']} fw-bold`} href="#">
              شفاء
            </a>

          </div>
        </nav>

        {/* الكارد */}
        <div className="container d-flex justify-content-center mt-5">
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
  );
}