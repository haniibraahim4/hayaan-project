import { Link } from "react-router-dom";
import Services from "./Services";
/* Midabada brand-ka (HAYAAN guide)
   Deep Purple #24134D | Royal Purple #3925A5 | Navy #111827
   Light Purple #A78BFA | Soft BG #F5F3FF | White #FFFFFF */

const bubbles = [
  ["Web", "top-[2%] left-[22%]"],
  ["App", "top-[10%] right-[6%]"],
  ["System", "top-[46%] right-[-3%]"],
  ["API", "bottom-[6%] right-[22%]"],
  ["Cloud", "bottom-[14%] left-[6%]"],
  ["UI/UX", "top-[44%] left-[-3%]"],
];

function Orbit() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-hidden="true"
    >
      <div className="absolute inset-[16%] rounded-full bg-[#A78BFA]/40 blur-3xl" />
      <div className="absolute inset-[6%] rounded-full border border-[#A78BFA]" />
      <div className="absolute inset-[22%] rounded-full border border-[#3925A5]/25" />
      <div className="absolute inset-[34%] flex items-center justify-center rounded-full bg-gradient-to-br from-[#A78BFA] to-[#3925A5] shadow-[0_20px_50px_rgba(57,37,165,0.35)]">
        <span className="font-['Poppins'] text-4xl font-bold text-white">
          H
        </span>
      </div>
      {bubbles.map(([label, pos]) => (
        <div
          key={label}
          className={`absolute ${pos} flex h-16 w-16 items-center justify-center rounded-full border border-[#A78BFA] bg-white font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#3925A5] shadow-md`}
        >
          {label}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-white font-['Inter'] text-[#111827]">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-2">
        <div>
          <h1 className="font-['Poppins'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-[44px]">
            Waxaan dhisnaa website, app iyo system ganacsigaaga koriya
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#111827]/80">
            Hayaan Web and Design waa koox yar oo xirfad leh. Waxaan kuu dhisnaa
            website, apps iyo nidaamyo casri ah, oo ku siinaya muuqaal xirfad
            leh.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-[#3925A5] px-7 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-white transition hover:bg-[#A78BFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3925A5]"
            >
              La xiriir
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-[#3925A5] px-7 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-[#3925A5] transition hover:bg-[#F5F3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3925A5]"
            >
              Naguabarso
            </Link>
          </div>
        </div>
        <Orbit />
      </section>
      <Services />
    </main>
  );
}
