import 'bootstrap/dist/css/bootstrap.min.css';
import style from "./AboutUs.module.css";
import bgImage from '../../assets/bgAll.png';


function App() {
  return (
    
<div className={style.app} dir="rtl">
    <div className="container d-flex justify-content-center  pt-5 pb-3">
          <div
                  className={`${style.card} pt-2 pb-0 px-3 text-center shadow-sm`}
                  style={{
                    width: "800px",
                    maxWidth: "1000px",
                    marginTop: "80px",
                    minHeight: "auto",
                    backgroundImage: `url(${bgImage})`, 
                    backgroundRepeat: "no-repeat",
                    backgroundSize:"350px",
                    backgroundPosition: "center",
                    backgroundBlendMode: "lighten",
                    color:"white",
                    position: "relative",
                    margin: "120px auto 50px auto",
                     marginBottom:"80px"
                   
                  }}
           >

   
       
   
        <div className="main-card text-center mt-2  p-2">
             
            <h3 className= {`fw-bold  ${style['heading-blue']}`}>شفاء</h3>
          

            <h5 className={` mt-1 ${style['text-green']}`}>
                رعاية طبية آمنة... لأن صحة أحبائك أولويتنا
            </h5>

            <p className=" mt-0 text-muted">
                شفاء منصة رقمية متخصصة تربطك بمقدمي الرعاية الصحية، لتساعدك في العثور على الحضانات،
                العنايات المركزة، والطاقم الطبي المتاح بسهولة وسرعة. نوفر لك إمكانية معرفة الأماكن المتوفرة والاطلاع على التفاصيل واختيار الرعاية المناسبة في الوقت الذي تحتاجه
            </p>
        </div>
    </div>
</div>
</div>


  );
}

export default App;