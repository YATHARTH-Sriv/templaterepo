const navItems = ["Docs", "Components"];
import { IoBulbSharp } from "react-icons/io5";

function Navbar() {
  return (
    <header className="w-full">
      <div className="mx-auto flex h-21 w-full max-w-485 items-center gap-4 px-5 sm:px-8 lg:px-10">
        <div className="flex items-center gap-7 lg:gap-8">
          <button
            type="button"
            aria-label="Homepage"
            className="inline-flex items-center text-zinc-100"
          >
           <IoBulbSharp/>
          </button>

          <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[16px] font-medium tracking-[-0.01em] text-zinc-100/95 transition-colors duration-200 hover:text-white"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        <div className="ml-auto flex min-w-0 items-center gap-3 sm:gap-4">

          <div className="hidden h-7 w-px bg-white/12 xl:block" />

          <a
            href="#"
            className="hidden items-center gap-2 text-[16px] font-medium tracking-[-0.01em] text-zinc-100/95 transition-colors duration-200 hover:text-white lg:flex"
            aria-label="GitHub stars"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M12 2C6.48 2 2 6.58 2 12.23C2 16.75 4.87 20.58 8.84 21.93C9.34 22.03 9.52 21.71 9.52 21.44C9.52 21.2 9.51 20.56 9.51 19.84C6.73 20.46 6.14 18.63 6.14 18.63C5.68 17.43 5.03 17.11 5.03 17.11C4.12 16.47 5.1 16.48 5.1 16.48C6.11 16.56 6.64 17.55 6.64 17.55C7.53 19.12 8.97 18.67 9.54 18.4C9.63 17.73 9.89 17.27 10.18 17.01C7.96 16.75 5.62 15.86 5.62 11.89C5.62 10.76 6.01 9.83 6.66 9.09C6.56 8.83 6.21 7.79 6.76 6.39C6.76 6.39 7.61 6.11 9.5 7.42C10.3 7.19 11.16 7.07 12.01 7.07C12.86 7.07 13.72 7.19 14.52 7.42C16.41 6.11 17.26 6.39 17.26 6.39C17.81 7.79 17.46 8.83 17.36 9.09C18.01 9.83 18.4 10.76 18.4 11.89C18.4 15.87 16.06 16.75 13.83 17.01C14.2 17.34 14.53 17.98 14.53 18.95C14.53 20.33 14.52 21.09 14.52 21.44C14.52 21.72 14.7 22.03 15.21 21.93C19.17 20.58 22 16.75 22 12.23C22 6.58 17.52 2 12 2Z" />
            </svg>
          </a>

          <div className="hidden h-7 w-px bg-white/12 lg:block" />

          <button
            type="button"
            className="hidden items-center text-zinc-100/90 transition-colors duration-200 hover:text-white lg:flex"
            aria-label="Community"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
              <path
                d="M7 9.5C8.2 8.3 9.91 7.55 11.8 7.55C13.7 7.55 15.4 8.3 16.6 9.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <path
                d="M7.1 14.35C8.25 15.9 9.95 16.85 11.8 16.85C13.75 16.85 15.53 15.82 16.68 14.16"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>

          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-100 px-5 text-[16px] font-medium tracking-[-0.01em] text-zinc-900 transition-colors duration-200 hover:bg-white"
          >
            <span className="text-[18px] leading-none">+</span>
            New
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
