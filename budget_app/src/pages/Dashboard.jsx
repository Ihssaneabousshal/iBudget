import React, { useEffect, useState } from 'react'
import { fetchData , fetchTransactions } from '../utils/fetchData';

import { useDateStore, useStateStore } from '../store/globaleState';

import Header from '../components/Header';
import Popper from '../components/Popper';
import Datepicker from '../components/sub-components/Datepicker';
import Card from '../components/sub-components/Card';
import Barg from '../components/sub-components/Barg';
import Create from '../components/Create';
import Transactions from '../components/Transactions';


export default function Dashboard() {


    const {startDate, endDate} = useDateStore()
    const {success,error , setSuccess, setError , reset } = useStateStore()
    const [option , setOption] = useState('All')
    const [total_deposit , setTotalDeposit] = useState(0)
    const [total_essential , setTotalEssential] = useState(0)
    const [total_discretionary , setTotalDiscretionary] = useState(0)
    const [total_savings , setTotalSavings] = useState(0)
    const [options , setOptions] = useState({})
    const [transactions , setTransactions] = useState('')
    

    const data_bar = [
        { name: "Geeksforgeeks", students: 400 , percentage:40 },
        { name: "Technical scripter", students: 700 , percentage:40},
        { name: "Geek-i-knack", students: 200 , percentage:40 },
        { name: "Geek-o-mania", students: 1000, percentage:40 },
    ];


    useEffect(()=>{
            const getData = async()=>{
                const {total , Options} = await fetchData(startDate, endDate)
                // console.log('rsu from useeffect', result)
                
                const transactions =await fetchTransactions(startDate,endDate);
                
                const savings = total["Deposit"] - total["Essential"] - total["Discretionary"]

                setTotalDeposit(total['Deposit'])
                setTotalEssential(total["Essential"])
                setTotalDiscretionary(total["Discretionary"])
                setTotalSavings(savings)
                setTransactions(transactions)
                setOptions(Options)

            }
            getData()
    } , [startDate, endDate , success])

    const [child, setChild]  = useState(<Create/>)

    const {setOpen ,openw} = useStateStore()

    const onClick = (e)=>{
        if(e.target.value == 'pick'){
            setOpen()
            setChild(<Datepicker setclose={reset}/>)
        }
        
    }
    
    const onChange= (e)=>{
        setOption(e.target.value)
    }
  return (
    <>
    {openw && <Popper children={child}/>}
    <div className='flex flex-col gap-5 h-screen mx-20 pt-2 '>
            
            {/* {openw && <Popper children={child}/>} */}
            <div className='flex justify-end  h-9'>
                <Header />
            </div>
            <div className='flex justify-between h-9'>
                <p className='font-bold text-xl'>Overview</p>
                <select name="" id="" onChange={onClick}>
                    <option value="">This month</option>
                    <option value="">Last trimester</option>
                    <option value="">Last year</option>
                    <option value="pick" >Pick a Date</option>
                </select>
            </div>
            <div className='flex gap-1 h-48'>
                <div className='flex-1 flex gap-1'>
                    <Card className="flex-1" description="Total Deposit"  amount={total_deposit}/>
                    <Card className="flex-1" description="Total Savings"  amount={total_savings}/>
                </div>
                <div className='flex-1 flex gap-1'>
                    <Card className="flex-1" description="Essential Expenditure"  amount={total_essential}/>
                    <Card className="flex-1" description="Discretionary Expenditure"  amount={total_discretionary}/>
                </div>
            </div>
            <div className='flex flex-1 gap-1 min-h-0'>
                <div className='flex-1 flex flex-col gap-2 border border-gray-200 rounded-md p-3'>
                    <div className='flex justify-between px-3 '><p className='font-bold text-xl'>Overview</p> 
                    <select name="" id="" onChange={onChange}>
                        {Object.keys(options).map((key)=> {
                            if(key== "All"){

                                return <option value={key} selected>{key}</option>
                            }
                            return <option value={key}>{key}</option>
                        })}
                    </select>
                    </div>
                    <Barg data={options[`${option}`]}/>
                </div>
                <div className='flex-1 overflow-y-auto border border-gray-200 rounded-md p-3'>
                        <Transactions transactions={transactions}/>
                </div>
            </div>        
    </div>
    </>
        
  )
}
