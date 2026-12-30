import Link from "next/link";

export function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 px-6 py-3 text-sm">
      <Link href="/" className="text-xl text-leaf">🌿 <b>Plant</b> Link</Link>
      <nav className="flex gap-5 font-medium sm:gap-10">
        <Link href="/">Home</Link>
        <Link href="/#plants">Browse Plants</Link>
        <Link href="/login">Chat</Link>
        <Link href="/login">My order</Link>
      </nav>
      <div className="flex items-center gap-4">
        <Link href="/login" className="font-medium">Login</Link>
        <Link href="/register" className="btn !px-4">Create Account</Link>
      </div>
    </header>
  );
}
