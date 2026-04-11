import styles from "./HelpCenter.module.css";

export default function HelpCenter() {
  return (
    <div className={styles.page}>
      <main className="d-flex justify-content-center w-100 my-5">
        <div className={styles.faqBox}>
          {/* العنوان الرئيسي */}
          <div className={styles.headerText}>
            <h1 className={styles.helpCenter}>مركز المساعدة</h1>
            <h2 className={styles.faqTitle}>الأسئلة الشائعة</h2>
          </div>

          <ul>
            <li>
              <strong className={styles.question}>كيف يمكنني حجز خدمة رعاية طبية؟</strong><br/>
              يمكنك تصفح الخدمات المتاحة واختيار الخدمة المناسبة ثم تسجيل اسم المريض ورقم الهاتف وإتمام الحجز بسهولة من خلال الموقع وسيتم التواصل لتأكيد الموعد المناسب في أسرع وقت.
            </li>

            <li>
              <strong className={styles.question}>هل أحتاج إلى إنشاء حساب قبل الحجز؟</strong><br/>
              نعم، يفضل إنشاء حساب لتسجيل بيانات التواصل ولتتمكن من متابعة حجوزاتك في أي وقت.
            </li>

            <li>
              <strong className={styles.question}>ما هي طرق الدفع المتاحة؟</strong><br/>
              نوفر عدة وسائل للدفع مثل الدفع الإلكتروني أو الدفع عند تقديم الخدمة حسب نوع الخدمة المتاحة.
            </li>

            <li>
              <strong className={styles.question}>كيف أتأكد من نجاح عملية الحجز؟</strong><br/>
              ستصلك رسالة تأكيد بعد إتمام الحجز تحتوي على تفاصيل الخدمة والموعد ومعلومات التواصل أو سيتم التواصل هاتفياً لتأكيد الموعد.
            </li>

            <li>
              <strong className={styles.question}>هل الخدمات متاحة في جميع المناطق؟</strong><br/>
              نحن نعمل على تغطية أكبر عدد ممكن من المناطق وزيادة عدد المستشفيات والمراكز الطبية.
            </li>

            <li>
              <strong className={styles.question}>ماذا أفعل إذا تأخر مقدم الخدمة؟</strong><br/>
              يمكنك التواصل مع الدعم فوراً وسيتم متابعة الموقف وتقديم المساعدة اللازمة.
            </li>

            <li>
              <strong className={styles.question}>كيف يمكنني التواصل مع الدعم؟</strong><br/>
              يمكنك التواصل معنا عبر صفحة “تواصل معنا” أو من خلال وسائل الاتصال الموضحة في الموقع.
            </li>

            <li>
              <strong className={styles.question}>هل بياناتي الشخصية والطبية آمنة؟</strong><br/>
              نلتزم بحماية جميع بيانات المستخدمين باستخدام أنظمة أمان متقدمة للحفاظ على الخصوصية.
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
}