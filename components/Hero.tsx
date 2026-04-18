import Link from "next/link";
import TemplateInstallCommand from "@/components/TemplateInstallCommand";

function Hero() {
  return (
    <section className="relative flex flex-1 flex-col items-center px-5 pb-16 pt-24 text-center sm:px-8 md:px-12 md:pt-28 lg:pt-30">
      <Link href={"https://starkzap.io/"} target="_blank">
      <button
        type="button"
        className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/8 bg-white/10 px-5 text-[15px] font-medium tracking-[-0.01em] text-orange-400 transition-colors duration-200 hover:bg-white/15"
      >
        Starkzap
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="text-zinc-200/70"
        >
          <path
            d="M3.5 8H12.5M12.5 8L8.85 4.35M12.5 8L8.85 11.65"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      </Link>

      <h1 className="mt-10 max-w-290 text-balance text-[20px] font-semibold leading-[1.03] tracking-[-0.042em] text-zinc-100 sm:text-[30px] lg:text-[60px]">
        Registry For Starknet Development
      </h1>

      <p className="mt-8 max-w-245 text-balance text-[18px] font-normal leading-[1.46] tracking-[-0.012em] text-zinc-300 sm:text-[23px]">
        A set of useful Starkzap components that you can add to your codebase <br/>in just one line.
      </p>

      <TemplateInstallCommand />
    </section>
  );
}

export default Hero;
