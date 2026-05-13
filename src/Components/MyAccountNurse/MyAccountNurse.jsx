import styles from "./MyAccountNurse.module.css";
import logo from "../../assets/ProfilePhotoMaleNurse.png";
import { useContext } from "react";

export default function MyAccountNurse() {

  return (
    <div className={styles.page}>
      {/* العنوان */}
      <div className={styles.title}>
        <img width="48" height="48" src="https://img.icons8.com/fluency-systems-regular/48/287CA1/guest-male.png" alt="guest-male"/>
        <h2>حسابي</h2>
      </div>
      <div className={styles.profileBox}>

        {/* RIGHT (الصورة + الاسم) */}
        <div className={styles.right}>
          <div className={styles.avatar}>
  <img src={logo} alt="" />
</div>
  <img
    className={styles.camera}
    src="https://img.icons8.com/material-outlined/24/287CA1/camera--v1.png"
    alt="camera"
  />


          <h3 className={styles.name}>محمد محمد</h3>
          <p className={styles.desc}>القليوبية,بنها,الاشارة</p>
        </div>

        {/* LEFT (البيانات) */}
        <div className={styles.left}>

          <div className={styles.inputWrapper}>
            <img className={styles.icon}
              src="https://img.icons8.com/ios/50/70B44F/phone--v1.png"
              alt=""
            />
            <div className={styles.text}>
              <span>رقم التليفون :</span>
              <span className={styles.value}>01020304050</span>
            </div>
          </div>

          <div className={styles.inputWrapper}>
            <img className={styles.icon}
              src="https://img.icons8.com/ios/50/70B44F/new-post--v1.png"
              alt=""
            />
            <div className={styles.text}>
              <span>البريد الإلكتروني :</span>
              <span className={styles.value}>aliemad@gmail.com</span>
            </div>
          </div>

          <div className={styles.inputWrapper}>
            <img className={styles.icon}
              src="https://img.icons8.com/ios/50/70B44F/lock--v1.png"
              alt=""
            />
            <div className={styles.text}>
              <span>الرقم السري :</span>
              <span className={styles.value}>************</span>
            </div>
          </div>

          <div className={styles.inputWrapper}>
            <img className={styles.icon}
              src="https://img.icons8.com/windows/32/70B44F/marker.png"
              alt=""
            />
            <div className={styles.text}>
              <span>المنطقة :</span>
              <span className={styles.value}>مركز بنها القليوبية</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
