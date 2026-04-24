import React, { useState ,useEffect } from 'react'
import style from './MyAccount.module.css'
import profileimg from '../../assets/profileimg.png'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
export default function MyAccount() {

const navigate = useNavigate();
const [TokenAccses, setTokenAccses] = useState(localStorage.getItem("userToken") );
const [userData, setUserData] = useState(null);
  function handleLogout() {
  
    localStorage.removeItem("userToken");
    
    navigate("/login");
  }
 async function getUserData() {

     try {
      let { data } = await axios.get(
        `https://medical-nest-back-end.vercel.app/user/`,
        { headers: { Authorization: `Bearer ${TokenAccses}` } }
      );

      if (data.message === "Done") {
        setUserData(data.data.account);
       localStorage.setItem("userData", JSON.stringify(data.data.account));
        
      }
    } catch (err) {
      console.log(err.response);
    }
  }

  useEffect(() => {
    getUserData();
  }, [TokenAccses]);

  return <>
       <div className={`${style.MyAccount} min-vh-100  `} style={{paddingTop:'135px', paddingBottom:'130px'}}>
        
        <div className='container text-center z-1 position-relative '>
          <h1 className='secondary-Green mb-4'>حسابي</h1>
          <div className={`row  mx-auto g-0 p-3  ${style.borderCard} rounded-4 `}>
             <div className={`col-5   border-3 ${style.borderStartBlue} d-flex flex-column align-items-center justify-content-center p-3 `}>
              <img src={profileimg} className=' rounded-circle img-fluid ' alt=""style={{width:'150px', height:'150px'}}/>
              <h3 className='primary-Blue'>{userData?.username}</h3>
              <h3 className='Gray'>{userData?.address}</h3>
                  <button onClick={handleLogout} className="btn btn-danger">
                        Logout
                     </button>
             </div>
             <div className="col-7  p-3 ">

              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4 mb-3`} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h4 className='fw-bold mt-3'>رقم التليفون : </h4>
                <p className='fs-4 fw-bold primary-Blue' >{userData?.phone}</p>
              </div>
              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4 mb-3`} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h4 className='fw-bold mt-3'>البريد الإلكتروني :</h4>
                <p className='fs-4 fw-bold primary-Blue'>{userData?.email}</p>
              </div>
              <div className={`${style.borderCard} d-flex flex-column align-items-start justify-content-center px-4 py-2 rounded-4`} style={{ overflow:'hidden', textOverflow: 'ellipsis' }}>
                <h4 className='fw-bold mt-3'>الرقم السري  </h4>
                <p className='fs-4 fw-bold primary-Blue' > {userData?.password} </p>
              </div>

             </div>

          </div>
        </div>


       </div>
  </> 
    
  
}
