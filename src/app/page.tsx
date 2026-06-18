import Image from "next/image";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070a10] text-[#f8efdc]">
      <Image
        src="/images/hero-flight.webp"
        alt="A night horizon above the clouds with a small moon and flight path."
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[#05070b]/35" />

      <section className="relative z-10 flex min-h-screen flex-col justify-between px-5 py-5 sm:px-8 sm:py-8 lg:px-10">
        <header className="flex items-center justify-between font-mono text-xs text-[#f8efdc]/60 sm:text-sm">
          <span>lost in flight</span>
          <a
            href="https://josua-sievers.de"
            className="transition hover:text-[#f8efdc] focus:outline-none focus:ring-2 focus:ring-[#f8efdc]/70 focus:ring-offset-4 focus:ring-offset-[#070a10]"
          >
            josua sievers
          </a>
        </header>

        <div className="pb-7 sm:pb-8">
          <h1 className="sr-only">lost in flight</h1>
          <p className="max-w-sm font-mono text-xs leading-6 text-[#ead8ad]/60">
            somewhere between departure and direction
          </p>
        </div>
      </section>
    </main>
  );
}
