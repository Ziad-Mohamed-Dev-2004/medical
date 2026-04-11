import 'bootstrap/dist/css/bootstrap.min.css';
import style from './OurServices.module.css';
import bgImage from '../../assets/bgAll.png';
 

export default function OurServices() {
  return (
    <>
      {/* الكارد */}
      <div className="container d-flex justify-content-center  pt-5 pb-3" >
        
        <div
          className={`${style.card} pt-2 pb-0 px-3 text-center shadow-sm`}
          style={{
           width:"600px",
           maxWidth: "900px",
           marginTop: "80px",
           minHeight: "328px",
            backgroundImage: `url(${bgImage})`, 
            backgroundRepeat: "no-repeat",
            backgroundSize:"350px",
            backgroundPosition: "center",
            backgroundBlendMode: "lighten",
           margin: "80px auto 100px auto"
            
           
          }}
        >

          <h4 className={`fw-bold mb-1 mt-1 text-end ${style['heading-blue']}`}>
            خدمات رعاية طبية متكاملة
          </h4>

          <p className={`mb-2 text-end fw-semibold ${style['text-green']}`}>
            نوفر مجموعة متنوعة من خدمات الرعاية الصحية التي تشمل:
          </p>

          <div className="row align-items-center">
            <div className="col-md-12 text-end">
              <ul className="list-unstyled m-0 p-0">
                <li className="mb-2">• حجز حضانات الأطفال</li>
                <li className="mb-2">• حجز عنايات مركزة</li>
                <li className="mb-2">• خدمات التمريض المنزلي</li>
                <li className="mb-2">• رعاية كبار السن</li>
                <li className="mb-2">• متابعة الحالات بعد العمليات</li>
                <li className="mb-1">• توفير طاقم رعاية متخصص</li>
              </ul>
            </div>
          </div>
          <p className={`mt-0 ${style['text-green']} ${style['last-line']}`}  style={{ maxWidth: "90%", marginRight: "0", marginLeft: "auto" }}>

            هدفنا هو تقديم رعاية إنسانية ومهنية في نفس الوقت
          </p>

        </div>
      </div>
    </>
  );
}