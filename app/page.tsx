import { Fraunces } from "next/font/google";
import Image from "next/image";
import Link from "next/link";

const serif = Fraunces({ subsets: ["latin"], weight: "700" });

export default function Home() {
  return (
    <main className="grid items-center gap-6 px-6 py-16 md:grid-cols-2 md:px-16 lg:px-32">
      <section>
        <p className="text-sm font-semibold text-leaf">PLANTS FOR EVERY SPACE</p>
        <h1 className={`${serif.className} mt-6 text-4xl leading-tight lg:text-6xl`}>
          Bring Nature
          <br />
          Closer to Home
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <Link href="/register" className="btn py-3">Start Growing</Link>
          <Link href="/login" className="link border-b border-leaf pb-2 text-sm">
            Already have an account
          </Link>
        </div>
      </section>

      <Image
        src="/image.png"
        alt="Young plants growing in nursery trays"
        width={1000}
        height={630}
        className="h-auto w-full rounded-tl-[90px] rounded-br-[90px] object-cover aspect-[1000/630]"
      />
    </main>
  );
}