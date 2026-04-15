import style from "./AboutUs.module.css";
import bgImage from '../../assets/bgAll.png';


function App() {
  return (
    
<div className={style.app} dir="rtl">
    <div className="container d-flex justify-content-center  pt-5 pb-3 px-0">
          <div
                  className={`${style.card} pt-2 pb-0  text-center shadow-sm`}
                 style={{
  

  backgroundImage: `url(${bgImage})`,
  backgroundRepeat: "no-repeat",
  backgroundSize: "673px 283px",
  
  backgroundPosition: "center 20px",
  backgroundBlendMode: "lighten",

  color: "white",
  position: "relative"
}}

           >

   
       
   
        <div className="main-card text-center mt-2  p-2">
             
            <h3 className= {`fw-semibold  mb-3 ${style['heading-blue']}`}>شفاء</h3>
          

            <h5 className={` mt-1  mb-3 ${style['text-green']}`}>
                رعاية طبية آمنة... لأن صحة أحبائك أولويتنا
            </h5>
       <p className=" mt-0   text-muted" style={{ fontFamily: "Segoe UI",
    fontWeight: 400,
    fontSize: "25px",
    lineHeight: "55px",
    letterSpacing: "0%",
    textAlign: "center",
    width: "100%",
    marginRight: "10px",
    direction: "rtl", whiteSpace: "nowrap",}}>
               
شفاء منصة رقمية متخصصة تربطك بمقدمي الرعاية الصحية، لتساعدك في العثور على الحضانات، <br />
    العنايات المركزة، والطاقم الطبي المتاح بسهولة وسرعة. نوفر لك إمكانية معرفة الأماكن المتوفرة <br />
    والاطلاع على التفاصيل واختيار الرعاية المناسبة في الوقت الذي تحتاجه
  </p>
              
        </div>
    </div>
</div>
</div>


  );
}

export default App;