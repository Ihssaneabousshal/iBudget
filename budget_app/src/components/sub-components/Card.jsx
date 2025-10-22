import React from 'react'
import { FaCaretUp } from 'react-icons/fa';
import { FaInstalod } from 'react-icons/fa';
const Card  = ({description , amount}) => <>
        <div className=' flex flex-col gap-3 border border-gray-200 rounded-md h-full justify-between w-full py-5 px-3'>
            <div className='flex items-center justify-between'>
                <div className='rounded-md h-9 items-center flex justify-center aspect-square border border-gray-200'>
                <FaInstalod/>
            </div>
                    <div className=' flex bg-green-300 py-0.5 px-3 rounded-md text-green-600 text-xs font-medium'> <FaCaretUp /> 12%</div>
            
            </div>
            
            <div className='flex flex-col gap-0.5'><p className='text-gray-400 font-light text-sm'>{description}</p>
            <p className='text-2xl font-semibold'>${amount}</p></div>
            
        </div>
</>

export default Card