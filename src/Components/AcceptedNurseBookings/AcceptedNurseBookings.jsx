import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import styles from "./AcceptedNurseBookings.module.css";
import bgImage from "../../assets/bgAll.png";
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

const AcceptedNurseBookings = () => {
  const { Token } = useContext(ContextAuthontaction);

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔥 الـ Modal
  const [selectedBooking, setSelectedBooking] = useState(null);

  const formatDate = (dateString) => {
    if (!dateString) return "";

    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };

    return new Date(dateString).toLocaleDateString("ar-EG", options);
  };

  const getStatusTranslation = (status) => {
    const statusMap = {
      pending: "قيد الانتظار",
      accepted: "مقبول",
      rejected: "مرفوض",
    };

    return statusMap[status] || status;
  };

  const getServiceTypeTranslation = (type) => {
    const serviceMap = {
      elderly_care: "رعاية كبار السن",
      newborn_care: "رعاية حديثي الولادة",
    };

    return serviceMap[type] || type || "غير معروف";
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);

        const response = await axios.get(
          "https://medical-nest-back-end.vercel.app/booking-staff/",
          {
            headers: {
              Authorization: `Bearer ${Token}`,
            },
          }
        );

        const serverData =
          response.data?.data?.result ||
          response.data?.result ||
          response.data?.data ||
          [];

        setBookings(serverData);
      } catch (err) {
        console.error("الخطأ الحقيقي:", err);
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    if (Token) {
      fetchBookings();
    }
  }, [Token]);

  // 🔥 فتح الـ Modal
  const handleDetailsClick = (booking) => {
    setSelectedBooking(booking);
  };

  if (loading) {
    return (
      <div className={styles.container}>
        <h2>جاري تحميل الحجوزات...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h2>خطأ: {error}</h2>
      </div>
    );
  }

  return (
    <section className={styles.container}>
      
      <div
        style={{
          position: "absolute",
          top: "41%",
          left: "60%",
          transform: "translate(-50%, -50%)",
          width: "900px",
          height: "600px",
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "75%",
          backgroundRepeat: "no-repeat",
          opacity: 0.09,
          zIndex: 0,
          pointerEvents: "none",
        }}
      />

      <div className={styles.header}>
        <div className={styles.head}>
          <div className={styles.titleWrapper}>
            <h2>الحجوزات المقبولة</h2>
          </div>
        </div>
      </div>

      <div className={styles.gridContainer}>
        {bookings.length > 0 ? (
          bookings.map((item) => (
            <div key={item._id} className={styles.card}>
              
              <div className={styles.cardHeaderGroup}>
                <span className={styles.dataText}>
                  {formatDate(item.createdAt)}
                </span>

                <span className={styles.label}>بيانات الطلب</span>

                <h3 className={styles.cardTitle}>حجز طاقم طبي</h3>
              </div>

              <div className={styles.details}>
                <p>
                  <strong>اسم المريض:</strong> {item.patientName}
                </p>

                <p>
                  <strong>رقم التليفون:</strong> {item.phone}
                </p>

                <p>
                  <strong>العنوان:</strong> {item.address}
                </p>

                <p>
                  <strong>الحالة:</strong>{" "}
                  {getStatusTranslation(item.status)}
                </p>

                <p>
                  <strong>نوع الخدمة:</strong>{" "}
                  {getServiceTypeTranslation(item.serviceType)}
                </p>
              </div>

              <button
                className={styles.detailsBtn}
                onClick={() => handleDetailsClick(item)}
              >
                تفاصيل الطلب
              </button>
            </div>
          ))
        ) : (
          <div className={styles.emptyCard}>
            لا توجد حجوزات حالياً
          </div>
        )}
      </div>

      {/* 🔥 الـ Modal */}
      {selectedBooking && (
        <div className={styles.modalOverlay}>
          
          <div className={styles.modalBox}>

            <button
              className={styles.closeBtn}
              onClick={() => setSelectedBooking(null)}
            >
              ×
            </button>

            <span className={styles.modalDate}>
              {formatDate(selectedBooking.createdAt)}
            </span>

            <h3 className={styles.modalTitle}>
              بيانات الطلب
            </h3>

            <div className={styles.modalDetails}>
              
              <p>
                <strong>اسم المريض:</strong>{" "}
                {selectedBooking.patientName}
              </p>

              <p>
                <strong>رقم التليفون:</strong>{" "}
                {selectedBooking.phone}
              </p>

              <p>
                <strong>العنوان:</strong>{" "}
                {selectedBooking.address}
              </p>

              <p>
                <strong>الحالة:</strong>{" "}
                {getStatusTranslation(selectedBooking.status)}
              </p>

              <p>
                <strong>نوع الخدمة:</strong>{" "}
                {getServiceTypeTranslation(
                  selectedBooking.serviceType
                )}
              </p>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AcceptedNurseBookings;