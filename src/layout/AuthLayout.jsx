import React from 'react'
import { Outlet } from 'react-router-dom'
import authImg from '../assets/auth/authImg.png'

const AuthLayout = () => {
    return (
        <div className='flex  justify-center items-center min-h-screen max-w-full bg-sky-50'>
            <div className='flex gap-x-12 items-center rounded-4xl '>
                <div className='w-[40%]'>
                    <img src={authImg} alt='auth Image' className='h-full w-[95%]' />
                </div>
                <div className='w-[60%]'><Outlet /></div>
            </div>
        </div>
    )
}

export default AuthLayout