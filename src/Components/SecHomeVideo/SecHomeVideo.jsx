import React from 'react'
import './SecHomeVideo.module.css'
import videoSrc from '../../assets/vid.MOV';
import { Link } from 'react-router-dom';
export default function SecHomeVideo() {
  return (
    <div className='vh-100 d-flex flex-column align-items-center justify-content-center position-relative overflow-hidden'>
      
      {/* الفيديو كـ Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
        }}
      >
        <source src={videoSrc} type="video/mp4" />
      </video>

      {/* طبقة داكنة فوق الفيديو عشان الكتابة تبان */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          zIndex: 1,
        }}
      />

      {/* الـ Content فوق الكل */}
      <div className='d-flex flex-column align-items-center justify-content-center gap-3' style={{ zIndex: 2, position: 'relative' }}>
        <h1 className=' text-stroke-white    fa-4x fw-bold'>Medical Nest</h1>
        <p className='text-stroke-primary-Blue fs-4 fw-bold'>لأن صحتك تهمنا… نوفر لك أفضل خدمة في الوقت المناسب</p>
        <Link to='/BookNow'>
          <button className='rounded-3 px-5 py-2 text-white bg-primary-Blue border-0 fs-3 box-shadow-Green'>
            احجز الآن
          </button>
        </Link>
      </div>

    </div>
  )
}