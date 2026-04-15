import style from './OurServices.module.css';
import bgImage from '../../assets/bgAll.png';
 

export default function OurServices() {
  return (
    <>
      {/* الكارد */}
      <div className="container d-flex justify-content-center  pt-5 pb-3 " >
        <div
  className={`${style.card} pt-3 pb-0 px-3 text-center shadow-sm`}
  style={{
    width: "1058px",
   
    margin: "80px auto",
  
    padding: "30px 20px",
  
    
backgroundImage: `url(${bgImage})`,
backgroundRepeat: "no-repeat",

backgroundSize: "673px 283px",
backgroundPosition: "center",
backgroundBlendMode: "lighten",
 
  }}
>
        
      

          <h4 className={` mb-3 mt-1  ${style['heading-blue']}`}>
            خدمات رعاية طبية متكاملة
          </h4>
          <p
  className={style.textGreen}
  style={{
    fontWeight: 700,
     fontSize: "30px",
    lineHeight: "55px",
    textAlign: "right",
    margin: 0,
   
  }}>نوفر مجموعة متنوعة من خدمات الرعاية الصحية التي تشمل: 
</p>

          

          <div className="row align-items-center">
            <div className="col-md-12 text-end">
              <ul className="list-unstyled m-0 p-0" >
              
                <li className="mb-2">• حجز حضانات الأطفال</li>
                <li className="mb-2">• حجز عنايات مركزة</li>
                <li className="mb-2">• خدمات التمريض المنزلي</li>
                <li className="mb-2">• رعاية كبار السن</li>
                <li className="mb-2">• متابعة الحالات بعد العمليات</li>
                <li className="mb-2">• توفير طاقم رعاية متخصص</li>
              </ul>
            </div>
          </div>
          <p className={style.textGreen}>
  هدفنا هو تقديم رعاية إنسانية ومهنية في نفس الوقت
</p>
       

        </div>
      </div>
    </>
  );
}