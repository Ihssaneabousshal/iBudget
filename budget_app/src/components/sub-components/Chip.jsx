import React from 'react'

export default function Chip({category}) {
    const colors  = {
        Deposit: '--primary-purple' ,
        Essential : '--primary-blue' ,
        Discretionary : '--primary-green' ,
    }
  return (
    <div className="w-34 rounded-2xl flex px-2 py-2 items-center gap-2" style={{backgroundColor: `var(${colors[category]})`}}> <span className='h-5 aspect-square rounded-full'style={{backgroundColor: '#00000016'}}></span> <p className='text-(--primary-navy)'>{category}</p> </div>
  )
}
