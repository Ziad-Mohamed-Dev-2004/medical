import React, { useEffect, useState } from "react";
import "./ConfirmAuth.module.css";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import bgicon from "../../assets/icons.png";

export default function ConfirmAuth() {
  const navigate = useNavigate();
  const location = useLocation();

  
  const email = location.state?.email;

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isLoading, setIsLoading] = useState(false);
  const [messageError, setMessageError] = useState("");

  
  useEffect(() => {
    document.getElementById("otp-0")?.focus();

  
    if (!email) {
      navigate("/Register");
    }
  }, []);

  
  function handleOtpChange(value, index) {
    
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    
    if (value && index < 5) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  }

  
  function handleKeyDown(e, index) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  }

  
  async function handleConfirmAuth(e) {
    e.preventDefault();

    setIsLoading(true);
    setMessageError("");

    try {
      const otpCode = otp.join("");

      // التحقق من عدد الأرقام
      if (otpCode.length < 6) {
        setMessageError("من فضلك أدخل رمز التحقق كامل");
        setIsLoading(false);
        return;
      }

      const { data } = await axios.patch(
        "https://medical-nest-back-end.vercel.app/auth/confirm-email",
        {
          email,
          otp: otpCode,
        }
      );

      if (data.message === "Email verified successfully") {
        navigate("/Login");
      }
    } catch (err) {
      setMessageError(
        err?.response?.data?.error_message ||
          "الكود غير صحيح أو انتهت صلاحيته"
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function handleResendOtp() {
    try {
      await axios.patch(
        "https://medical-nest-back-end.vercel.app/auth/resend-confirm-email",
        {
          email,
        }
      );

      alert("تم إعادة إرسال رمز التحقق");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <>
      <div
        style={{
          backgroundImage: `url(${bgicon})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "100vh",
          borderBottom: "2px solid #70B44F",
          paddingTop: "115px" 
        }}
        className="d-flex justify-content-center align-items-center"
      >

        <div
          className="bg-light rounded-4 p-5 text-center shadow"
          style={{
            width: "450px",
            minHeight: "430px",
          }}
        >
          
          <div className="mb-4">
            <h2 className=" fw-bold">
              Email Verification
            </h2>
          </div>

         
          <p
            className="primary-Blue mb-5 fw-bold w-75 text-center mx-auto"
            style={{
              lineHeight: "1.5",
            }}
          >
            أدخل رمز التحقق المكون من 6 أرقام
            الذي تم إرساله إلى بريدك الإلكتروني
          </p>

          
          <form onSubmit={handleConfirmAuth}>
            
            <div className="d-flex justify-content-center gap-2 mb-4"   style={{ direction: "ltr" }}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) =>
                    handleOtpChange(e.target.value, index)
                  }
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  style={{
                    width: "55px",
                    height: "55px",
                    textAlign: "center",
                    fontSize: "24px",
                    borderRadius: "10px",
                    border: "1px solid #7BAE7F",
                    outline: "none",
                  }}
                />
              ))}
            </div>

            
            {messageError && (
              <div className="alert alert-danger">
                {messageError}
              </div>
            )}

            {isLoading ? (
              <button
                className="btn btn-Green w-100 py-3 fw-bold"
                disabled
              >
                جاري التحقق...
              </button>
            ) : (
              <button
                type="submit"
                className="btn btn-Green w-100 py-3 fw-bold"
              >
                تأكيد الحساب
              </button>
            )}
          </form>

          <button
            type="button"
            onClick={handleResendOtp}
            className="btn border-0 mt-3 secondary-Green"
          >
            إعادة إرسال الرمز
          </button>
        </div>
      </div>
    </>
  );
}