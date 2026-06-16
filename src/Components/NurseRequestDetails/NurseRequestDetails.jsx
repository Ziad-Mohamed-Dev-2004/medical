import React, { useState, useContext } from "react";
import axios from "axios";
import style from "./NurseRequestDetails.module.css";
import bgImage from "../../assets/bgAll.png";
import serv3 from "../../assets/serv3.jpg";
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import { useLocation } from "react-router-dom";

export default function NurseRequestDetails() {

  const { Token } = useContext(ContextAuthontaction);

  const location = useLocation();

  const request = location.state?.request;

  const BASE_URL = "https://medical-nest-back-end.vercel.app";

  const [status, setStatus] = useState(request?.status);

  const handleAccept = async () => {

    const id = request?._id || request?.id;

    if (!id) return alert("معرف الطلب غير موجود");

    try {

      await axios.put(
        `${BASE_URL}/booking-staff/${id}`,
        { status: "confirmed" },
        {
          headers: {
            Authorization: `Bearer ${Token}`,
          },
        }
      );

      setStatus("confirmed");

      alert("تم قبول الطلب بنجاح ✅");

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.error_message ||
        "فشل قبول الطلب"
      );

    }

  };

  if (!request) {

    return <h2>لا توجد بيانات للطلب</h2>;

  }

  return (

    <div className={style.page}>

      <div className={style.headerWrapper}>

        <img
          src={serv3}
          alt="icon"
          className={style.avatar}
        />

        <h4 className={style.pageTitle}>
          تفاصيل طلب الطاقم الطبي
        </h4>

      </div>

      <div
        className={style.card}
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "673px 283px",
          backgroundPosition: "center 70%",
          backgroundColor: "rgba(255,255,255,0.9)",
          backgroundBlendMode: "overlay",
        }}
      >

        <div className={style.header}>

          <span className={style.date}>
            {request.createdAt
              ? new Date(request.createdAt).toLocaleString("ar-EG")
              : ""}
          </span>

        </div>

        <h6 className={style.title}>
          بيانات الطلب
        </h6>

        <div className={style.data}>

          <div className={style.row}>
            <span className={style.label}>
              اسم المريض :
            </span>

            <span>
              {request.patientName || "غير مسجل"}
            </span>
          </div>

          <div className={style.row}>
            <span className={style.label}>
              رقم التليفون :
            </span>

            <span>
              {request.phone || "غير متوفر"}
            </span>
          </div>

          <div className={style.row}>
            <span className={style.label}>
              العنوان :
            </span>

            <span>
              {request.address || "غير متوفر"}
            </span>
          </div>

          <div className={style.state}>
            <span className={style.label}>
              الحالة :
            </span>

            <span
              className={style.value}
              style={{
                color:
                  status === "confirmed"
                    ? "green"
                    : "red",
              }}
            >

              {status === "pending"
                ? "قيد الانتظار"
                : "تم التأكيد"}

            </span>
          </div>

          <div className={style.row}>
            <span className={style.label}>
              نوع الخدمة :
            </span>

            <span>

              {request.serviceType === "elderly_care"
                ? "رعاية كبار السن"
                : request.serviceType === "newborn_care"
                ? "رعاية حديثي الولادة"
                : "غير معروف"}

            </span>
          </div>

        </div>

      </div>

      <button
        className={style.btn}
        onClick={handleAccept}
        disabled={status === "confirmed"}
      >

        {status === "confirmed"
          ? "تم القبول"
          : "قبول الطلب"}

      </button>

    </div>

  );

}