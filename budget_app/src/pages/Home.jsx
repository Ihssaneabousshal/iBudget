import {Link, useNavigate  } from 'react-router-dom';


export default function Home() {
    const navigate = useNavigate()
  return (
    <div className='flex h-full flex-col items-center justify-end pb-[20%] gap-10 '>

        <div className='flex flex-col gap-2 items-center'>
            <p className='font-bold text-(--primary-navy) text-5xl'>Administer your finances</p>
            <p className='font-bold text-(--primary-navy) text-5xl'>without fuss</p>
        </div>
        <p className='font-mono text-(--primary-yellow) text-lg'>in charge of your own administration</p>
        <div className='flex gap-4'>
            <button className='bg-(--primary-navy) hover:scale-110 text-white font-bold py-2 px-4 w-25 rounded' onClick = {()=> navigate('/login')}> Login</button>
            <button className=' hover:scale-110 border-2 font-bold  border-(--primary-navy) py-2 px-4 rounded w-25 text-(--primary-navy)' onClick = {()=> navigate('/signin')}> Sign In</button>
        </div>
        
    </div>
          
  )
}
