
import React, { useState } from "react";
import "./AboutUs.module.css"; 

export default function AboutUs() {
  const [showBooking, setShowBooking] = useState(false);
  const [showRequests, setShowRequests] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [name, setName] = useState("");
  const [service, setService] = useState("");

  const handleBooking = () => {
    setShowBooking(true);
    setShowRequests(false);
  };

  const handleRequests = () => {
    setShowRequests(true);
    setShowBooking(false);
  };

  const confirmBooking = () => {
    const newBooking = { name, service };
    setBookings([...bookings, newBooking]);
    setName("");
    setService("");
  };

  return (
   <div className="container" dir="rtl">
      <h2>شفاء</h2>

      <a href="#" onClick={handleBooking}>احجز الآن</a> |{" "}
      <a href="#" onClick={handleRequests}>طلبات الحجز</a>

      <hr />

      <h1>Shifa</h1>

      <p>رعاية طبية آمنة ... لأن صحة أحبائك أولويتنا</p>

      <p>
        شفاء منصة رقمية متخصصة تربطك بمقدمي الرعاية الصحية، لتساعدك في العثور على
        الحضانات، العنايات المركزة، والطاقم الطبي المتاح بسهولة وسرعة.
        نوفر لك إمكانية معرفة الأماكن المتوفرة والاطلاع على التفاصيل واختيار
        الرعاية المناسبة في الوقت الذي تحتاجه.
      </p>

      <button onClick={handleBooking}>احجز الآن</button>

      {/* نموذج الحجز */}
      {showBooking && (
        <div>
          <h3>احجز موعد</h3>

          <input
            type="text"
            placeholder="اسمك"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br /><br />

          <input
            type="text"
            placeholder="الخدمة المطلوبة"
            value={service}
            onChange={(e) => setService(e.target.value)}
          />
          <br /><br />

          <button onClick={confirmBooking}>تأكيد الحجز</button>
        </div>
      )}

      {/* طلبات الحجز */}
      {showRequests && (
        <div>
          <h3>طلبات الحجز</h3>
          <ul>
            {bookings.map((b, index) => (
              <li key={index}>
                {b.name} - {b.service}
              </li>
            ))}
          </ul>
        </div>
      )}

      <hr />

      {/* Footer */}
      <p>تابعنا</p>
      <input type="email" placeholder="ادخل بريدك الإلكتروني" />
      <button>اشتراك</button>

      <p>شفاء</p>
      <ul>
        <li>من نحن</li>
        <li>خدماتنا</li>
        <li>احجز الآن</li>
        <li>طلبات الحجز</li>
        <li>آراء العملاء</li>
      </ul>

      <p>الدعم</p>
      <ul>
        <li>الشروط والأحكام</li>
        <li>مركز المساعدة</li>
        <li>تواصل معنا</li>
        <li>سياسة الخصوصية</li>
      </ul>

      <p>© 2026 Shifa - جميع الحقوق محفوظة</p>

      <p>
        📞 +10123456789<br />
        📧 demo@gmail.com<br />
        📍 BANHA, Egypt
      </p>
    </div>
  );
}