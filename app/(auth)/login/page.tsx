import LoginForm from "@/components/auth/LoginForm";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Login" };

export default function Page() {
  return (
    <div className="pt-8">
      <Link href="/" className="text-sm font-semibold">← Back</Link>
      <p className="mt-6 text-xs font-bold tracking-widest text-leaf">JOIN PLANTLINK</p>
      <h1 className="mt-2 text-3xl font-bold">Login to your account</h1>
      <p className="mt-2 mb-8 text-sm text-black/60">A little greener, every day.</p>
      <LoginForm />
    </div>
  );
}
