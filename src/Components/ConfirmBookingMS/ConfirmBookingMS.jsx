import { useContext, useEffect } from "react";
import { ContextUser } from "../ContextAPI/ContextUser";
import { useNavigate } from "react-router-dom";
import styles from "./ConfirmBookingMS.module.css";
import bgImage from "../../assets/serv3.jpg";

export default function ConfirmBookingMS() {
  const { bookingMSData } = useContext(ContextUser);
  const navigate = useNavigate();

  // لو مفيش بيانات حجز يرجعه لصفحة الحجز
  useEffect(() => {
    if (!bookingMSData) {
      navigate("/medicalstaff");
    }
  }, [bookingMSData, navigate]);

  // أثناء التحويل أو لو البيانات لسه مش جاهزة
  if (!bookingMSData) {
    return null;
  }

  // تحويل نوع الخدمة للعربي
  const serviceName =
    bookingMSData.service === "elderly_care"
      ? "رعاية كبار السن"
      : bookingMSData.service === "post_surgery"
      ? "رعاية بعد العمليات"
      : bookingMSData.service === "newborn_care"
      ? "متابعة الأطفال حديثي الولادة"
      : "غير محدد";

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logoContainer}>
          <img src={bgImage} alt="logo" className={styles.logo} />
          <h1>طاقم طبي</h1>
        </div>
      </header>

      {/* Card */}
      <main className="d-flex justify-content-center align-items-center w-100">
        <div className={styles.card}>
          <h3 className={styles.title}>بيانات الطلب</h3>
          <h2 className={styles.subtitle}>حجز طاقم طبي</h2>

          <div className={styles.info}>
            <p>
              <strong>اسم المريض:</strong> {bookingMSData.name}
            </p>

            <p>
              <strong>رقم التليفون:</strong> {bookingMSData.phone}
            </p>

            <p>
              <strong>العنوان:</strong> {bookingMSData.address}
            </p>

            <p>
              <strong>الحالة الطبية:</strong>{" "}
              {bookingMSData.condition || "غير محددة"}
            </p>

            <p>
              <strong>نوع الخدمة:</strong> {serviceName}
            </p>
          </div>
        </div>
      </main>

      {/* Success Message */}
      <div className={styles.successBox}>
        <div className={styles.icon}>✓</div>
        <p>تم إرسال طلب الحجز بنجاح</p>
      </div>
    </div>
  );
}