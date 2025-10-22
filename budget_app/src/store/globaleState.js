import { success } from 'zod'
import { create } from 'zustand'

const format = (date)=>{
    return new Date(date).toISOString().substring(0, 10)
}

export const useDateStore = create((set) => ({
  startDate: new Date().toISOString().substring(0, 8)+"01",
  endDate: new Date().toISOString().substring(0, 10),
  setStartDate: (startDate) => {
    if(startDate){
         set({ startDate: format(startDate) })
    }
  },
  setEndDate: (endDate) => {
    if(endDate){
         set({ endDate: format(endDate) })
    }
  },

}))


export const useStateStore = create((set)=>({
    openw: false , 
    success: false,
    error: false ,
    setOpen:()=> set({openw: true})  ,
    setSuccess : ()=> set({success: true}),
    setError: ()=> set({error: true}),
    reset : ()=> set({openw: false , success:false , error:false})
}))


export const useUserStore = create((set)=>({
    isAuth: false , 
    setAuth:()=> set({isAuth: true})  ,
    setLogout : ()=> set({isAuth: false}),
}))





