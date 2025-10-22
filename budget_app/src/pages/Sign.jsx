import React, { Children } from 'react'
import blueImg from '../assets/img/blue.jpg'
import { useNavigate } from 'react-router-dom'

// Create an account
export default function Sign({title , description , desc2,utility , children}) {
    const navigate = useNavigate()
  return (
    <div className='flex h-screen w-full p-4 '>
      <div className='flex-2/5 rounded-md' style={{ 
        backgroundImage: `url(${blueImg})`,
        backgroundSize: 'cover', 
        backgroundRepeat: 'no-repeat', 
      }} >

      </div>

      <div className='flex-3/5 flex items-center  flex-col gap-4 pt-[3%]'>
        <div className='bg-gray-50 flex rounded-md p-1 items-center aspect-square hover:cursor-pointer' onClick={()=>navigate('/')}>
            <p className='text-xs font-serif font-bold'>iBudget</p>
        </div>
        <p className='text-4xl font-serif'>{title}</p>
        <p className='text-sm'>{description} <button className='text-xs font-semibold hover:underline' onClick={()=>navigate(utility)}>{desc2}</button></p>
            {children}

      
        
        
        
      </div>
    </div>
  )
}