"use client"
import { LoginDto } from "@/lib/dto/login.dto";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import {useForm } from "react-hook-form";
import InputBox from "./InputBox";
import Link from "next/link";

export default function LoginForm(){
    const{
        register, 
        handleSubmit, 
        reset, 
        formState:{errors}
    } = useForm<LoginDto>({
        resolver: classValidatorResolver(LoginDto),
        mode:"onTouched",
        defaultValues:{email:"", password:""}
    });

    const onSubmit=()=>{
        alert("Ready to send to backend");
        reset();
    };

    return(
        <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
             <InputBox label="Email" type="email" error={errors.email?.message} {...register("email")} />
            <InputBox label="Password" type="password" error={errors.password?.message} {...register("password")} />
            <p className="text-right text-sm"><Link href="/forget-password" className="link">Forgot password?</Link></p>

            <div className="space-y-4 text-center text-sm">
                <button type="submit" className="btn w-32">Login</button>
                <p>Don’t have an account? <Link href="/register" className="link">Create now</Link></p>

            </div>
        </form>
    )
}