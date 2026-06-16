import styles from "./MyAccountNurse.module.css";
import logo from "../../assets/ProfilePhotoMaleNurse.png";
import { useContext } from "react";
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";

export default function MyAccountNurse() {
  // جلب بيانات المستخدم من الـ Context
  const { UserData } = useContext(ContextAuthontaction);
   
  // لو البيانات لسه متحملتش
  if (!UserData) {
    
    return (
      <div className={styles.page}>
        <div className={styles.title}>
          <img
            width="48"
            height="48"
            src="https://img.icons8.com/fluency-systems-regular/48/287CA1/guest-male.png"
            alt="guest-male"
          />
          <h2>حسابي</h2>
        </div>

        <div
          style={{
            textAlign: "center",
            marginTop: "100px",
            fontSize: "24px",
            color: "#287CA1",
            fontWeight: "bold",
          }}
        >
          جاري تحميل البيانات...
        </div>
      </div>
    );
  }

  // استخراج البيانات بشكل منظم
  const {
    username,
    firstName,
    lastName,
    email,
    phone,
    address,
    coverProfilePictures,
  } = UserData;

  // الاسم النهائي
  const fullName =
    username || `${firstName || ""} ${lastName || ""}`.trim() || "بدون اسم";

  // الصورة الشخصية
  const profileImage =
    coverProfilePictures && coverProfilePictures.length > 0
      ? coverProfilePictures[0].secure_url
      : logo;

  return (
    <div className={styles.page}>
      {/* العنوان */}
      <div className={styles.title}>
        <img
          width="48"
          height="48"
          src="https://img.icons8.com/fluency-systems-regular/48/287CA1/guest-male.png"
          alt="guest-male"
        />
        <h2>حسابي</h2>
      </div>

      <div className={styles.profileBox}>
        {/* RIGHT (الصورة + الاسم) */}
        <div className={styles.right}>
          <div className={styles.avatar}>
            <img
              src={profileImage}
              alt="Profile"
              onError={(e) => {
                e.target.src = logo;
              }}
            />
          </div>

          <img
            className={styles.camera}
            src="https://img.icons8.com/material-outlined/24/287CA1/camera--v1.png"
            alt="camera"
          />

          <h3 className={styles.name}>{fullName}</h3>

          <p className={styles.desc}>{address || "لا يوجد عنوان متاح"}</p>
        </div>

        {/* LEFT (البيانات) */}
        <div className={styles.left}>
          {/* رقم الهاتف */}
          <div className={styles.inputWrapper}>
            <img
              className={styles.icon}
              src="https://img.icons8.com/ios/50/70B44F/phone--v1.png"
              alt="phone"
            />
            <div className={styles.text} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
              <span>رقم التليفون :</span>
              <span className={styles.value}>
                {phone || "غير متوفر"}
              </span>
            </div>
          </div>

          {/* البريد الإلكتروني */}
          <div className={styles.inputWrapper}>
            <img
              className={styles.icon}
              src="https://img.icons8.com/ios/50/70B44F/new-post--v1.png"
              alt="email"
            />
            <div className={styles.text}>
              <span>البريد الإلكتروني :</span>
              <span className={styles.value}>
                {email || "غير متوفر"}
              </span>
            </div>
          </div>

          {/* كلمة المرور */}
          <div className={styles.inputWrapper}>
            <img
              className={styles.icon}
              src="https://img.icons8.com/ios/50/70B44F/lock--v1.png"
              alt="password"
            />
            <div className={styles.text}>
              <span>الرقم السري :</span>
              <span className={styles.value}>************</span>
            </div>
          </div>

          {/* المنطقة */}
          <div className={styles.inputWrapper}>
            <img
              className={styles.icon}
              src="https://img.icons8.com/windows/32/70B44F/marker.png"
              alt="location"
            />
            <div className={styles.text}>
              <span>المنطقة :</span>
              <span className={styles.value}>
                {address || "غير متوفر"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}