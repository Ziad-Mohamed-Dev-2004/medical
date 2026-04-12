import "./RegisterNurse.module.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";


export default function RegisterNurse() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [messageError, setmessageError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isDragging, setIsDragging] = useState(false); // حالة السحب

  async function handleRegister(values) {
    setIsLoading(true);
    let { data } = await axios
      .post("https://medical-nest-back-end.vercel.app/auth/signup", values)
      .catch((err) => {
        setIsLoading(false);
        setmessageError(
          err?.response?.data?.extra?.errors[0]?.details[0]?.message ||
            "حدث خطأ غير متوقع",
        );
        console.log(err.response);
      });
    if (data.message === "User created successfully") {
      navigate("/Login");
      setIsLoading(false);
    }
  }

  let validation = Yup.object({
    username: Yup.string()
      .required("اسم المستخدم مطلوب")
      .matches(
        /^[\u0600-\u06FF]+(\s[\u0600-\u06FF]+)+$/,
        "لازم تكتب الاسم الأول واسم العائلة (حروف عربية فقط)",
      ),

    email: Yup.string()
      .required("البريد الإلكتروني مطلوب")
      .email("البريد الإلكتروني غير صالح")
      .matches(
        /^[^\s@]+@([a-zA-Z0-9-]+\.){1,2}(com|net|edu)$/,
        "البريد لازم ينتهي بـ com أو net أو edu",
      ),

    password: Yup.string()
      .required("الرقم السري مطلوب")
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "كلمة المرور لازم تحتوي على حرف كبير وصغير ورقم ورمز خاص",
      ),

    confirmPassword: Yup.string()
      .oneOf([Yup.ref("password")], "تأكيد الرقم السري غير متطابق")
      .required("تأكيد الرقم السري مطلوب"),
    phone: Yup.string()
      .required("رقم التليفون مطلوب")
      .matches(/^(20|2|\+2)?01[0-25]\d{8}$/, "رقم الهاتف غير صحيح"),

    address: Yup.string()
      .required("عنوان المستخدم مطلوب")
      .min(5, "العنوان لازم يكون على الأقل 5 حروف")
      .max(200, "العنوان لا يزيد عن 200 حرف")
      .matches(
        /^[a-zA-Z0-9\u0600-\u06FF\s,.\-#\/]+$/,
        "العنوان يحتوي على حروف غير مسموح بها",
      ),

    role: Yup.string().required("نوع الحساب مطلوب"),

    gender: Yup.string().required("النوع مطلوب"),
  });

  let formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
      phone: "",
      confirmPassword: "",
      address: "",
    },
    validationSchema: validation,

    onSubmit: (values) => {
      handleRegister(values);
      // Perform registration logic here, such as making an API call to register the user
    },
  });

  return  <>

        <div className="w-100">

              <h1 className="mb-4 primary-Blue"> انشاء حساب ممرض </h1>

              <form onSubmit={formik.handleSubmit}>
            

                {/* gender */}

                <div className="d-inline-flex justify-content-around w-75 mb-3">
                  <label className="form-label   secondary-Green fw-bold">
                    {" "}
                    النوع :
                  </label>
                  <div className="">
                    <input
                      type="radio"
                      name="gender"
                      value="0"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="form-check-input me-2"
                    />
                    <label className="me-3">ذكر</label>
                  </div>

                  <div className="">
                    <input
                      type="radio"
                      name="gender"
                      value="1"
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      className="form-check-input me-2"
                    />
                    <label className="me-3">أنثى</label>
                  </div>
                </div>

                {formik.errors.gender && formik.touched.gender && (
                  <div className="alert alert-danger mt-2">
                    {formik.errors.gender}
                  </div>
                )}

                {/* username */}
                <input
                  type="text"
                  name="username"
                  value={formik.values.username}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control my-3 border-Green py-3"
                  placeholder="اسم المستخدم"
                />
                {formik.errors.username && formik.touched.username && (
                  <div className="alert alert-danger">
                    {formik.errors.username}
                  </div>
                )}

                {/* email */}
                <input
                  type="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control my-3 border-Green py-3"
                  placeholder="البريد الإلكتروني"
                />
                {formik.errors.email && formik.touched.email && (
                  <div className="alert alert-danger">
                    {formik.errors.email}
                  </div>
                )}

                {/* address */}
                <input
                  type="text"
                  name="address"
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control my-3 border-Green py-3"
                  placeholder="عنوان المستخدم"
                />
                {formik.errors.address && formik.touched.address && (
                  <div className="alert alert-danger">
                    {formik.errors.address}
                  </div>
                )}

                {/* phone */}
                <input
                  type="tel"
                  name="phone"
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control my-3 border-Green py-3"
                  placeholder="رقم التليفون"
                />
                {formik.errors.phone && formik.touched.phone && (
                  <div className="alert alert-danger">
                    {formik.errors.phone}
                  </div>
                )}

                {/* password */}

                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="form-control my-3 border-Green py-3 pe-3"
                    placeholder="الرقم السري"
                  />

                  <i
                    className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "15px",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#5C7681",
                    }}
                  ></i>
                </div>

                {formik.errors.password && formik.touched.password && (
                  <div className="alert alert-danger">
                    {formik.errors.password}
                  </div>
                )}

                {/* confirmPassword */}
                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="form-control my-3 border-Green py-3 pe-3"
                    placeholder="تأكيد الرقم السري  "
                  />

                  <i
                    className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"}`}
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "15px",
                      transform: "translateY(-50%)",
                      cursor: "pointer",
                      color: "#5C7681",
                    }}
                  ></i>
                </div>
                {formik.errors.confirmPassword &&
                  formik.touched.confirmPassword && (
                    <div className="alert alert-danger">
                      {formik.errors.confirmPassword}
                    </div>
                  )}

                {/* attachment */}
                <div className="mb-3">
                  <label className="form-label  my-3 primary-Blue ">
                    {" "}
                    ارفع مستندات التحقق (صورة البطاقة (الوجهين) , كارنيه النقابة
                    ساري)
                  </label>
                  <div
                    className=" rounded-3 p-4 text-center"
                    style={{
                      borderStyle: "dashed",
                      borderWidth: "2px",
                      borderColor: "#4CAF50",
                      cursor: "pointer",
                      backgroundColor: isDragging ? "#f0fff0" : "transparent", // يتغير لون الخلفية لما تسحب
                    }}
                    onClick={() =>
                      document.getElementById("attachment").click()
                    }
                    onDragOver={(e) => {
                      e.preventDefault(); // ضروري عشان يسمح بالـ drop
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault(); // يمنع الـ browser من يفتح الملف
                      setIsDragging(false);
                      const file = e.dataTransfer.files[0]; // ياخد أول ملف تم سحبه
                      formik.setFieldValue("attachment", file);
                    }}
                  >
                    {/* Cloud Icon */}
                    <div className="mb-2">
                      <i className="fa-solid fa-cloud-arrow-up fa-3x primary-Blue"></i>
                    </div>

                    <p className="fw-bold mb-1">
                      Drag & drop files or{" "}
                      <span className="text-decoration-underline primary-Blue">
                        Browse
                      </span>
                    </p>

                    <p
                      className="secondary-Green "
                      style={{ fontSize: "13px" }}
                    >
                      Supported formats: JPEG, PNG, GIF, MP4, PDF, PSD, AI,
                      Word, PPT
                    </p>

                    <input
                      type="file"
                      id="attachment"
                      name="attachment"
                      onChange={(e) =>
                        formik.setFieldValue(
                          "attachment",
                          e.currentTarget.files[0],
                        )
                      }
                      onBlur={formik.handleBlur}
                      style={{ display: "none" }}
                    />
                  </div>

                  {formik.errors.attachment && formik.touched.attachment && (
                    <div className="alert alert-danger mt-2">
                      {formik.errors.attachment}
                    </div>
                  )}
                </div>

                {/* button */}
                {isLoading ? (
                  <button
                    className="btn btn-Green w-100 py-3 fw-bold fs-4"
                    disabled
                  >
                    جاري الانشاء...
                  </button>
                ) : (
                  <button
                    className="btn btn-Green w-100 py-3 fw-bold fs-4"
                    disabled={!(formik.isValid && formik.dirty)}
                  >
                    انشاء
                  </button>
                )}
              </form>

              {/* server error */}
              {messageError && (
                <div className="alert alert-danger mt-3">{messageError}</div>
              )}

              <p className="text-center mt-5">
                لديك حساب بالفعل؟{" "}
                <Link
                  to="/Login"
                  className="text-decoration-none secondary-Green"
                >
                  تسجيل الدخول
                </Link>
              </p>
            </div>

    </>
 
}
