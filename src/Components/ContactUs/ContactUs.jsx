import styles from "./ContactUs.module.css";
import logo from "../../assets/profileimg.png"; // عدلي المسار لو مختلف

export default function ContactUs() {
  return (
    <div className={styles.page}>

      {/* البوكس */}
      <div className={styles.contactBox}>

        <h2 className={styles.title}>تواصل معنا</h2>

        <img src={logo} alt="Logo" className={styles.logo} />

        <h3 className={styles.name}>علي عماد</h3>

        <input
          type="email"
          placeholder="البريد الإلكتروني"
          className={styles.inputField}
        />

        <textarea
          placeholder="استفسارك"
          className={styles.textAreaField}
        ></textarea>

      </div>

      {/* زرار بره البوكس */}
      <button className={styles.sendButton}>إرسال</button>

    </div>
  );
}