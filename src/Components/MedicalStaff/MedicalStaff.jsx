import React, { useState } from "react";
import style from "./MedicalStaff.module.css";
import bgImage from '../../assets/bgAll.png';



export default function MedicalStaff() {

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    service: "",
    condition: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.phone || !form.address || !form.service) {
      alert("من فضلك املي كل البيانات");
    } else {
      alert("تم الحجز بنجاح ✅");
    }
  };

  return (
    <div className={style.page}>

      {/* الهيدر */}
      <div className={style.headerWrapper}>
        <img src={bgImage} alt="icon" className={style.avatar} />
       
        <h4 className={style.title}>طاقم طبي</h4>
      </div>
      <div
           className={style.card}
           style={{
  backgroundImage: `url(${bgImage})`,
  backgroundRepeat: "no-repeat",
  backgroundSize: "90% auto",
 
  backgroundPosition: "130% 80%",
  backgroundColor: "rgba(255,255,255,0.9)",
  backgroundBlendMode: "overlay"
 
}}>
 
  
           



      {/* الكارد */}
      <p className={style.text}>
  خدمة متابعة ورعاية المرضى <br />
  أو الأطفال في المنزل أو أي مكان
</p>
   

        {/* الراديو */}
        <div className={style.radioGroup}>
          <label style={{ direction: "rtl" }}>
         
            <input type="radio" name="service" value="elder" onChange={handleChange} />
            رعاية كبار السن
          </label>

          <label>
            <input type="radio" name="service" value="post" onChange={handleChange} />
            رعاية بعد العمليات
          </label>

          <label>
            <input type="radio" name="service" value="baby" onChange={handleChange} />
            متابعة الأطفال حديثي الولادة
          </label>
        </div>
   

        <input name="name" placeholder="اسم المريض" onChange={handleChange} className={style.input} />
        <input name="phone" placeholder="رقم التليفون" onChange={handleChange} className={style.input} />
        <input name="address" placeholder= " العنوان او المكان " onChange={handleChange} className={style.input} />
        <textarea
  name="condition"
  placeholder="الحالة الطبية"
  className={style.textarea}
  onChange={handleChange}
/>
</div>

        <button onClick={handleSubmit} className={style.button}>
          تأكيد الحجز
        </button>

    </div>
  );
}