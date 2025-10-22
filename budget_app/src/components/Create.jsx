import {useState , useRef} from 'react'
import { createTransaction } from '../utils/fetchData'
import { useStateStore } from '../store/globaleState'
import { options } from '../utils/options'

export default function Create() {
    const {success,error , setSuccess, setError , reset } = useStateStore()
    const [subcategories , setOptions ] = useState([])
    const [category , setCategory] = useState("")
    const [subcategory , setSubcategory] = useState("")
    const description = useRef("")
    const amount = useRef("")

    const onSelect = (e)=>{
        setOptions(options[e.target.value])
        setCategory(e.target.value)
    }
    const onSelectSub = (e)=>{
        setSubcategory(e.target.value)
    }
    const onSubmit = async(e)=>{
        e.preventDefault()
        try {
            const data = {
                description : description.current.value ,
                category : category ,
                subcategory: subcategory , 
                amount : Number(amount.current.value)
            }
            const result =  await createTransaction(data)
            setSuccess()
        }catch(err){
            console.log('failed to create new transaction')
            setError()
        }
    }
    const close = ()=> {
        reset()
    }
  return (
    <>
            {!error && !success && <form className='flex w-full flex-col gap-5 p-5' onSubmit={onSubmit}>
                <input required type="text" ref={description} placeholder='Description'/>
                <select required name="" placeholder='' id=""  value={category} onChange={onSelect}>
                    <option value="" disabled>Select one--</option>
                        {Object.keys(options).map((option)=> <option value={option} >{option}</option> )}
                </select>
                <select value={subcategory} required onChange={onSelectSub} name="" id="">
                    <option value="" disabled>Select one--</option>
                    {subcategories.length > 0 && subcategories.map((value)=> <option value={value}>{value}</option>)}
                </select>
                <input required type="number" ref={amount} placeholder='Amount'/>
                <button type="submit" className='bg-(--primary-navy) px-2 py-1 text-white font-semibold text-sm rounded-2xl'>Add</button>
            </form>}
            {success && <><span>v</span> <p>Create successeded</p></>}
            {error && <><span>x</span> <p>Create failed</p></>}
    </>
  )
}
