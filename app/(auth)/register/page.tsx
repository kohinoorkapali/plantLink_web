import RegisterPasswordForm from "@/components/auth/RegisterPasswordForm";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata={title:"Create account"};

export default function Page(){
    return(
        <>
        <Link href="/" className="text-sm font medium" >Back</Link>
        <h1 className="mt-2 mb-4 text-2xl font-bold"> Create Account</h1>
        <RegisterPasswordForm/>
        </>
    );
}