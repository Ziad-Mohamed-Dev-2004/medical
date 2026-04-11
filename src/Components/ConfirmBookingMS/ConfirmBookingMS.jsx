import styles from "./ConfirmBookingMS.module.css";
import bgImage from '../../assets/serv3.jpg';
export default function ConfirmBookingMS() {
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
            <p>اسم المريض</p>
            <p>رقم التليفون</p>
            <p>العنوان</p>
            <p>الحالة</p>
            <p>نوع الخدمه :رعايه كبار السن</p>
          </div>
        </div>
      </main>

      {/* Success Message */}
      <div className={styles.successBox}>
        <div className={styles.icon}>✓</div>
        <p>تم إرسال طلب الحجز</p>
      </div>
    </div>
  );
}