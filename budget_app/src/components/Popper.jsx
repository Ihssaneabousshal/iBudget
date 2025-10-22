import {useState , useRef} from 'react'
import { createTransaction } from '../utils/fetchData'
import { useStateStore } from '../store/globaleState'
import { AiOutlineClose } from 'react-icons/ai';

export default function Popper({children}) {
    const { reset } = useStateStore()
   

    const close = ()=> {
        reset()
    }
  return (
    <div className='absolute z-10 p-0 m-0 w-full h-full bg-gray-300/50 flex items-center justify-center'>
      <button className='absolute top-5 right-5  aspect-square text-gray-500 font-mono text-3xl hover:text-gray-700 hover:scale-105' onClick={close}><AiOutlineClose/></button>
      <div className='relative w-[70%] py-5 bg-white rounded-s flex items-center flex-col'>
            
                {children}
      </div>
    </div>
  )
}
