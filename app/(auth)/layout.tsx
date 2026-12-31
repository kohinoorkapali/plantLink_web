"use client";
import { usePathname } from "next/navigation";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  const photo = usePathname() === "/login" ? "/login.jpg" : "/register_photo.jpg";

  return (
    <div className="grid min-h-[calc(100dvh-65px)] md:grid-cols-[45%_1fr]">
      <div className="hidden bg-leaf-deep bg-cover bg-center md:block" style={{ backgroundImage: `url('${photo}')` }} />
      <main className="flex justify-center px-6 py-6">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}