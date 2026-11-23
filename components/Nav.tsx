import Image from "next/image";

export default function Nav() {
  return (
    <nav className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-[1372px] items-center justify-between px-4 py-4 sm:px-6 md:px-[34px]">
        {/* Logo (right side in RTL) */}
        <a
          href="#"
          className="relative block h-[42px] w-[clamp(112px,38vw,150px)] sm:w-[160px] md:w-[194px]"
        >
          <Image
            src="/assets/brand/deploy-logo.svg"
            alt="deploy"
            fill
            priority
            className="object-contain object-right [filter:brightness(0)_invert(1)]"
          />
        </a>

        {/* CTA button (left side in RTL) */}
        <a
          href="#contact"
          className="rounded-lg bg-gradient-to-b from-[#63a3fe] to-[#1687f7] px-4 py-2.5 text-center text-[18px] font-medium tracking-[-0.6px] text-white transition-transform hover:-translate-y-0.5 sm:px-5 sm:text-[20px] md:text-[22px]"
        >
          לתיאום שיחת מיפוי
        </a>
      </div>
    </nav>
  );
}
