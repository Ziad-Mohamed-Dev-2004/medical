
export default function Footer() {
  return (
    <footer className="footer">
      {/* الاشتراك */}
      <div className="footer-section">
        <p>تابعنا</p>
        <input type="email" placeholder="ادخل بريدك الإلكتروني" />
        <button>اشتراك</button>
      </div>

      {/* شفاء */}
      <div className="footer-section">
        <p>شفاء</p>
        <ul>
          <li>من نحن</li>
          <li>خدماتنا</li>
          <li>احجز الآن</li>
          <li>طلبات الحجز</li>
          <li>آراء العملاء</li>
        </ul>
      </div>

      {/* الدعم */}
      <div className="footer-section">
        <p>الدعم</p>
        <ul>
          <li>الشروط والأحكام</li>
          <li>مركز المساعدة</li>
          <li>تواصل معنا</li>
          <li>سياسة الخصوصية</li>
        </ul>
      </div>

      {/* معلومات التواصل */}
      <div className="footer-section">
        <p>© 2026 Shifa - جميع الحقوق محفوظة</p>
        <p>
          📞 +10123456789 <br />
          📧 demo@gmail.com <br />
          📍 BANHA, Egypt
        </p>
      </div>
    </footer>
  );
}