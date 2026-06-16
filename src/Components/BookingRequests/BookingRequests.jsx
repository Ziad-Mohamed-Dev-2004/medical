import React, { useState, useEffect, useContext } from "react";
import styles from "./BookingRequests.module.css";
import medicalIcon from "../../../src/assets/serv3.jpg";
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import { useNavigate } from "react-router-dom";

const BookingRequests = () => {

  const { Token } = useContext(ContextAuthontaction);

  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchRequests = async () => {

      try {

        const response = await fetch(
          "https://medical-nest-back-end.vercel.app/booking-staff",
          {
            method: "GET",

            headers: {
              Authorization: `Bearer ${Token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const result = await response.json();

        if (!response.ok) {

          throw new Error(
            result?.message ||
            result?.error_message ||
            "فشل في جلب البيانات"
          );

        }

        const data =
          result?.data?.result ||
          result?.result ||
          result?.data ||
          [];

        setRequests(Array.isArray(data) ? data : []);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }

    };

    if (Token) {
      fetchRequests();
    }

  }, [Token]);

  // 🔥 هنا التنقل لصفحة التفاصيل
  const handleDetailsClick = (requestData) => {

    navigate("/NurseRequestDetails", {
      state: {
        request: requestData,
      },
    });

  };

  const formatDate = (dateString) => {

    if (!dateString) return "";

    const options = {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };

    return new Date(dateString).toLocaleDateString(
      "ar-EG",
      options
    );

  };

  const getStatusTranslation = (status) => {

    const statusMap = {
      pending: "قيد الانتظار",
      accepted: "مقبول",
      rejected: "مرفوض",
      confirmed: "تم التأكيد",
    };

    return statusMap[status] || status;

  };

  if (loading) {

    return (
      <div className={styles.container}>
        <h2>جاري تحميل الطلبات...</h2>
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

      <div className={styles.header}>

        <div className={styles.head}>

          <div className={styles.titleWrapper}>

            <img
              src={medicalIcon}
              alt="Medical Icon"
              className={styles.headerIcon}
            />

            <h2>طلبات حجز الطاقم الطبي</h2>

          </div>

        </div>

      </div>

      <div className={styles.gridContainer}>

        {requests.length > 0 ? (

          requests.map((item) => (

            <div
              key={item._id}
              className={styles.card}
            >

              <span className={styles.dataText}>
                {formatDate(item.createdAt)}
              </span>

              <span className={styles.label}>
                بيانات الطلب
              </span>

              <h3 className={styles.cardTitle}>
                حجز طاقم طبي
              </h3>

              <div className={styles.details}>

                <p>
                  <strong>اسم المريض:</strong>{" "}
                  {item.patientName || "غير متوفر"}
                </p>

                <p>
                  <strong>رقم التليفون:</strong>{" "}
                  {item.phone || "غير متوفر"}
                </p>

                <p>
                  <strong>العنوان:</strong>{" "}
                  {item.address || "غير متوفر"}
                </p>

                <p>
                  <strong>الحالة:</strong>{" "}
                  {getStatusTranslation(item.status)}
                </p>

                <p>
                  <strong>نوع الخدمة:</strong>{" "}

                  {item.serviceType === "elderly_care"
                    ? "رعاية كبار السن"
                    : item.serviceType === "newborn_care"
                    ? "رعاية حديثي الولادة"
                    : "غير معروف"}

                </p>

              </div>

              <button
                className={styles.detailsBtn}
                onClick={() =>
                  handleDetailsClick(item)
                }
              >

                تفاصيل الطلب

              </button>

            </div>

          ))

        ) : (

          <div className={styles.emptyCard}>
            لا توجد طلبات حالياً
          </div>

        )}

      </div>

    </section>

  );

};

export default BookingRequests;