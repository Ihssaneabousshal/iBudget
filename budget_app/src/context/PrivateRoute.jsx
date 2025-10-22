import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useUserStore } from '../store/globaleState'
import { useEffect } from 'react'



export const PrivateRoutes = () => {
const {isAuth , setAuth , setLogout} = useUserStore()
const navigate = useNavigate()
const checkToken = async()=>{
    return await fetch('http://localhost:3000/user/auth' ,{
      method:'POST', 
      credentials: "include" 
    }).then(() => setAuth()).catch(()=>{setLogout()
      navigate('/login')
    })
}
useEffect(()=>{
  // console.log('ehmm is fired')
  checkToken()
} , [])
return (
    isAuth ? <Outlet/> : <Navigate to='/login'/>
  )
}