import styles from "./TermsAndConditions.module.css";

export default function TermsAndConditions() {
  return (
    <div className={styles.page}>
     

      {/* Content */}
      <main className={`d-flex justify-content-center align-items-center w-100 my-5`}>
  <div className={`card ${styles.termsBox}`}>
    <h2 className=" mb-3">الشروط والأحكام</h2>
    <p className=" mb-4">
      باستخدامك لهذا الموقع فإنك توافق على الالتزام بالشروط والسياسات
      المنظمة لتقديم خدمات الرعاية الصحية.
    </p>
    <ul>
      <li>يلتزم المستخدم بتقديم بيانات صحيحة أثناء الحجز.</li>
      <li>يحق للموقع تعديل أو تحديث الخدمات دون إشعار مسبق.</li>
      <li>يجب الالتزام بمواعيد الحجز المحددة.</li>
      <li>أي إساءة استخدام للخدمة قد تؤدي إلى إيقاف الحساب.</li>
    </ul>
  </div>
</main>

     
    </div>
  );
}