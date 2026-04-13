import React from 'react'
import './NotFound.module.css'
import bg404 from '../../assets/404.png'
export default function NotFound() {
  return <>

    <div className='container p-5 min-vh-100 d-flex justify-content-center align-items-center flex-column'>
      <div className='w-75 d-flex justify-content-center align-items-center flex-column'>
     <img src={bg404} alt="404" className=' w-100' />
     <p className='text-center fs-1 fw-bold mt-5 w-75 Gray'> نعتذر الصفحة التي تحاول الوصول إليها غير موجودة.</p>
    </div>
    </div>

  </>
}
