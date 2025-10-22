import { useNavigate } from 'react-router-dom';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signin } from '../utils/user';
import Sign from './Sign';

export default function SignIn() {
    const navigate = useNavigate();
    const userSchema = z.object({
        username: z.string()
        .min(4, "Username should have minimum length of 4" )
        .max(9 , 'Username can not exceed 9 charachters')
        .regex(
            /^[a-z0-9]{6,20}$/,
            "Username must not contain special characters or uppercase letters"
        ),
        email:z.string().email("Invalid Email" ) ,
        password: z.string()
                .min(8, "Password should have minimum length of 8")
                .max(15, "Password is too long")
                .regex(/^(?=.*[A-Z]).{8,}$/, "Should Contain at least one uppercase letter and have a minimum length of 8 characters.")
    })

    const {register , handleSubmit , formState : {errors}} =useForm({
        resolver:zodResolver(userSchema)
    })

    const onSubmit = async(data) =>{
      const result  =await signin(data)
      console.log(result)
      if(result.valid){
        navigate("/login");
      }
      else{
        console.log('register failed')
      }
    };

    const SignInForm =() => <>
        <form className='flex flex-col gap-4  w-[80%]' onSubmit={handleSubmit(onSubmit)}>
        <label className='text-xs font-medium' htmlFor="">Username <span className='text-red-600'>*</span></label>
        <input className='' placeholder='Enter username' {...register("username")}/>
        {errors.username && <p className='input_error'>{errors.username.message}</p>} 
        <label htmlFor="">Email <span className='text-red-600'>*</span></label>
        <input {...register("email")} placeholder='Enter email' />
        {errors.email && <p className='input_error'>{errors.email.message}</p>} 
        <label htmlFor="">Password <span className='text-red-600'>*</span></label>
       <input type='password' placeholder='Enter password' {...register("password")} />
        {errors.password && <p className='input_error'>{errors.password.message}</p>} 
<button className='bg-(--primary-navy) w-full text-white text-xs mt-4 font-medium rounded-md py-2' type="submit">Create Account</button>    </form>
    </>
  return (
        
    <>
      <Sign title={'Create an account'} description={'Already have an account'} desc2={'Log in'} utility={'/login'}>
        <SignInForm/>
      </Sign>
    </>
    
  )
}




{/* <form action="" className='w-[80%] flex  gap-3 flex-col' onSubmit={onSubmit}>
            <label className='text-xs font-medium' htmlFor="">Username <span className='text-red-600'>*</span></label>
            <input className=' ' type="text" placeholder='Enter your username' />
            
            <label htmlFor="">Email <span className='text-red-600'>*</span></label>
            <input type="text" placeholder='Enter your email' />

            <label htmlFor="">Password <span className='text-red-600'>*</span></label>
            <input type="text" placeholder='Enter your password' />

            <button className='bg-(--primary-navy) w-full text-white text-xs mt-4 font-medium rounded-md py-2' type="submit">Create Account</button>

        </form> */}