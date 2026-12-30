"use client"
import { RegisterDto } from "@/lib/dto/register.dto"
import { classValidatorResolver } from "@hookform/resolvers/class-validator"
import { useForm, useWatch } from "react-hook-form"
import InputBox from "./InputBox";
import Link from "next/link";

const tab = "cursor-pointer rounded-md py-2 text-center text-sm font-semibold has-checked:bg-white has-checked:text-leaf has-focus-visible:outline-2";
 //Allows this component to use React hooks and browser interactions.
export default function RegisterPasswordForm(){
    const{
        register, 
        handleSubmit, 
        control, 
        reset, 
        formState: {errors}
    }= useForm<RegisterDto>({
        resolver: classValidatorResolver(RegisterDto), //rules come from the register dto suh as validation and if pasword matches,
        mode: "onTouched",
        defaultValues:{
            accountType:"customer",
            firstName:"",
            lastName:""  ,
            nurseryName:"",
            nurseryLocation:"",
            phone:"",
            email:"",
            password:"",
            confirmPassword:""      
        }
    });

    const isOwner = useWatch({
        control, name:"accountType"
    }) ==="owner";

    const onSumit=()=>{
        alert("Ready to send to backend");
        reset();
    }

    return(
        <form noValidate  onSubmit={handleSubmit(onSumit)} className="grid grid-col-2 gap-x-4 gap-y-5">
            <div className="col-span-2 grid grid-cols-2 rounded-lg bg-black/10 p-1">
                <label className={tab}><input type="radio" value="customer" className="sr-only" {...register("accountType")} />Customer</label>
                <label className={tab}><input type="radio" value="owner" className="sr-only" {...register("accountType")} />Nursery Owner</label>
            </div>

            <InputBox className={isOwner ? "" : "col-span-2"} label="First name" error={errors.firstName?.message} {...register("firstName")} />
            <InputBox className={isOwner ? "" : "col-span-2"} label="Last name" error={errors.lastName?.message} {...register("lastName")} />
            {isOwner && (
                <>
                <InputBox className="col-span-2" label="Nursery name" error={errors.nurseryName?.message} {...register("nurseryName")} />
                <InputBox label="Nursery location" error={errors.nurseryLocation?.message} {...register("nurseryLocation")} />
                <InputBox label="Phone number" type="tel" error={errors.phone?.message} {...register("phone")} />
                </>
            )}
            
            <InputBox className="col-span-2" label="Email" type="email" error={errors.email?.message} {...register("email")} />
            <InputBox className="col-span-2" label="Password" type="password" error={errors.password?.message} {...register("password")} />
            <InputBox className="col-span-2" label="Confirm password" type="password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />

            <div className="col-span-2 space-y-2 text-center text-sm">
                <button type="submit" className="btn">Create Account</button>
                <p>Already have an account? <Link href="/login" className="link">Login</Link></p>
            </div>
        </form>
    )
}