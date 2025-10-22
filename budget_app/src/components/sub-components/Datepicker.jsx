import {useState} from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useDateStore } from '../../store/globaleState';
export default function Datepicker({setclose}) {

    const { setStartDate , setEndDate} = useDateStore()
    const [start , setStart] = useState('')
    const [end , setEnd] = useState("")

    
    
  const onChange = (date) => {
    const [s , d] = date
    setStart(s)
    setEnd(d)
  }
  const onSubmit = ()=>{
    if(start){
        setStartDate(start)
    }
    if(end){
        setEndDate(end)
    }else{
        setEndDate(start)
    }
    setclose()
  }
  return (
    <>
        <DatePicker selected={start} startDate={start} endDate={end} inline selectsRange onChange={onChange} maxDate={new Date() } 
    >
            <button type="submit" className='bg-(--primary-navy) text-white p-2 font-mono rounded-sm' onClick={onSubmit}>Submit</button>
            
    </DatePicker>
    </>
  )
}
