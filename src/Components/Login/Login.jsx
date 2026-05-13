import React, { useContext, useEffect } from "react";
import { ContextAuthontaction } from "../ContextAPI/ContextAuthontaction";
import "./Login.module.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import bgicon from "../../assets/icons.png";

export default function Login() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [messageError, setmessageError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

const {setToken , setUserData, setRole ,Role, setisLoggedIn , UserData , isLoggedIn}= useContext(ContextAuthontaction);

async function handleLogin(values) {
  setIsLoading(true);
  try {
    let { data } = await axios.post(
      "https://medical-nest-back-end.vercel.app/auth/login",
      values,
    );
    
    if (data.message === "Done Login") {
      const token = data.data.access_token;
      setToken(token);
      localStorage.setItem('token', token);

      try {
        const userData = await axios.get(
          "https://medical-nest-back-end.vercel.app/user/profile",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        
        setUserData(userData.data.data.account);
        localStorage.setItem('userData', JSON.stringify(userData.data.data.account ));
       
        setRole(userData.data.data.account.role);
      } catch (profileErr) {
        console.error("Profile fetch failed:", profileErr); // ← هتشوف المشكلة هنا
      }

      setisLoggedIn(true);
      
      
    }
  } catch (err) {
    setmessageError(err?.response?.data?.error_message || "حدث خطأ غير متوقع");
  } finally {
   
    setIsLoading(false);
  }
}

useEffect(() => {
  if (UserData && isLoggedIn) {
    if (Role === 0) {
      navigate("/HomeAdmin");
    }else if (Role === 1) {
      navigate("/HomeHospital");
    } else if (Role === 3) {
      navigate("/HomeNurse");
    } else {
      navigate("/");
    }
    
  }
}, [UserData, isLoggedIn]);

  let validation = Yup.object({
    email: Yup.string()
      .required("البريد الإلكتروني مطلوب")
      .email("البريد الإلكتروني غير صالح"),

    password: Yup.string()
      .required("الرقم السري مطلوب")
      .min(8, "كلمة المرور لازم تكون على الأقل 8 أحرف"),
  });

  let formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: validation,

    onSubmit: (values) => {
      handleLogin(values);
      // Perform login logic here, such as making an API call to authenticate the user
    },
  });
  return (
    <>
      <div
        className=""
        style={{
          backgroundImage: `url(${bgicon})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          borderBottom: "2px solid #70B44F",
        }}
      >
        <div className="container  ">
          <div
            className="row  align-items-end   justify-content-center  pb-5"
            style={{ paddingTop: "125px" }}
          >
            <div className="col-5 bg-light text-center  rounded-4 px-5 py-5 mt-5">
              <h2 className="mb-4 primary-Blue  ">تسجيل الدخول</h2>
              <form onSubmit={formik.handleSubmit}>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  className="form-control my-3 border-Green py-3"
                  placeholder="البريد الإلكتروني"
                />
                {formik.errors.email && formik.touched.email ? (
                  <div className="alert alert-danger">
                    {formik.errors.email}
                  </div>
                ) : null}
                {/* PASSWORD + EYE */}
                <div className="position-relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="form-control my-3 border-Green py-3 pe-2"
                    placeholder="الرقم السري"
                  />

                  <i
                    className={`fa-solid ${showPassword ? "fa-eye-slash" : "fa-eye"} `}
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

                {isLoading ? (
                  <button
                    className="btn btn-Green w-100 py-3 fw-bold fs-4"
                    disabled
                  >
                    جاري التسجيل...
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-Green w-100 py-3 fw-bold fs-4"
                    disabled={!(formik.isValid && formik.dirty)}
                  >
                    تسجيل
                  </button>
                )}
              </form>
              {messageError ? (
                <div className="alert alert-danger mt-3">{messageError}</div>
              ) : null}
              <p className="text-center mt-5 ">
                ليس لديك حساب؟
                <Link
                  to="/Register"
                  className="text-decoration-none secondary-Green"
                >
                  إنشاء حساب
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
