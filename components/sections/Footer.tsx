import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#0b242d] py-10">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-6 px-6 md:flex-row-reverse">
        <a href="#" className="relative block h-9 w-[150px]">
          <Image
            src="/assets/brand/deploy-logo.svg"
            alt="deploy"
            fill
            className="object-contain [filter:brightness(0)_invert(1)]"
          />
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[18px] text-white/70">
          <a href="#contact" className="transition hover:text-white">
            צור קשר
          </a>
          <a href="#" className="transition hover:text-white">
            תנאי שימוש
          </a>
          <a href="#" className="transition hover:text-white">
            מדיניות פרטיות
          </a>
        </nav>

        <p className="text-[18px] text-white/50">
          © {new Date().getFullYear()} deploy. כל הזכויות שמורות.
        </p>
      </div>
    </footer>
  );
}
