import { useNavigate } from 'react-router-dom';
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { login  } from '../utils/user';
import Sign from './Sign';

export default function Login() {
    const navigate = useNavigate();
    const userSchema = z.object({
        email:z.string().email("Invalid Email" ) ,
        password: z.string()
                .regex(/^(?=.*[A-Z]).{8,}$/, "Invalid Password")
    })

    const {register , handleSubmit , formState : {errors}} =useForm({
        resolver:zodResolver(userSchema)
    })

    const onSubmit = async(data) =>{
      const result  =await login(data)
      console.log(result)
      if(result.valid){
        navigate("/dashboard");
      }
      else{
        console.log('register failed')
      }
    };

    const SignInForm =() => <>
        <form className='flex flex-col gap-4 w-[80%]' onSubmit={handleSubmit(onSubmit)}>
        <label htmlFor="">Email <span className='text-red-600'>*</span></label>
        <input {...register("email")} placeholder='Enter email' />
        {errors.email && <p className='input_error'>{errors.email.message}</p>} 
        <label htmlFor="">Password <span className='text-red-600'>*</span></label>
        <input type='password' placeholder='Enter password' {...register("password")} />
        {errors.password && <p className='input_error'>{errors.password.message}</p>} 
        <button className='bg-(--primary-navy) w-full text-white text-xs mt-4 font-medium rounded-md py-2' type="submit">Continue</button>    </form>
    </>

  return (
    <>
    <Sign title={'Sign In'} description={"Still don't have an account?"} desc2={'Register'} utility={'/register'}>
      <SignInForm  />
    </Sign>
    </>
  )
}
