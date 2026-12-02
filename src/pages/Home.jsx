import { Link } from "react-router-dom";

/* Midabada brand-ka (HAYAAN guide)
   Deep Purple #24134D | Royal Purple #3925A5 | Navy #111827
   Light Purple #A78BFA | Soft BG #F5F3FF | White #FFFFFF */

const services = [
  { title: "Website", text: "Website casri ah oo degdeg ah, shaashad kasta ku fiican." },
  { title: "App mobile", text: "Apps Android iyo iPhone oo fudud in la isticmaalo." },
  { title: "Nidaamyo (Systems)", text: "Dashboard, xisaabaad iyo nidaam maamul oo ganacsigaaga ku habboon." },
  { title: "UI/UX Design", text: "Naqshad nadiif ah oo macaamiishaadu jecel yihiin." },
  { title: "Brand & Logo", text: "Logo, midab iyo aqoonsi ku siinaya muuqaal xirfad leh." },
  { title: "Hosting & Taageero", text: "Waan ilaalinaa website-kaaga oo waan cusboonaysiinaa." },
];

const steps = [
  { title: "Build", text: "Waxaan dhisnaa website ama system si ay u shaqeyso, u ammaan badan tahay, oo u fudud tahay." },
  { title: "Design", text: "Naqshad ku habboon brand-kaaga, oo aan ku qurxinno qaab fudud." },
  { title: "Grow", text: "Waxaan kaa caawinaa inaad helo macaamiil badan, oo aad ganacsigaaga ku koriso." },
];

function Orbit() {
  const bubbles = [
    ["Web", "top-[2%] left-[22%]"],
    ["App", "top-[10%] right-[6%]"],
    ["System", "top-[46%] right-[-3%]"],
    ["API", "bottom-[6%] right-[22%]"],
    ["Cloud", "bottom-[14%] left-[6%]"],
    ["UI/UX", "top-[44%] left-[-3%]"],
  ];
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[440px]" aria-hidden="true">
      <div className="absolute inset-[16%] rounded-full bg-[#A78BFA]/40 blur-3xl" />
      <div className="absolute inset-[6%] rounded-full border border-[#A78BFA]" />
      <div className="absolute inset-[22%] rounded-full border border-[#3925A5]/25" />
      <div className="absolute inset-[34%] flex items-center justify-center rounded-full bg-gradient-to-br from-[#A78BFA] to-[#3925A5] shadow-[0_20px_50px_rgba(57,37,165,0.35)]">
        <span className="font-['Poppins'] text-4xl font-bold text-white">H</span>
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
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-2">
        <div>
         <h1 className="font-['Poppins'] text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-[44px]">
  Waxaan dhisnaa website, app iyo system ganacsigaaga koriya
</h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#111827]/80">
            Hayaan Web and Design waa koox yar oo xirfad leh. Waxaan kuu dhisnaa
            website, apps iyo nidaamyo casri ah, oo ku siinaya muuqaal xirfad leh.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="rounded-full bg-[#3925A5] px-7 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-white transition hover:bg-[#A78BFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3925A5]"
            >
              La xiriir
            </Link>
            <Link
              to="/portfolio"
              className="rounded-full border border-[#3925A5] px-7 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-[#3925A5] transition hover:bg-[#F5F3FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3925A5]"
            >
              Shaqadeenna
            </Link>
          </div>
        </div>
        <Orbit />
      </section>

      {/* Adeegyada */}
      <section className="bg-[#F5F3FF] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-['Poppins'] text-3xl font-bold">Waxaan qabanaa</h2>
          <p className="mt-3 max-w-xl text-[#111827]/80">
            Dhammaan waxaad u baahan tahay si aad online ugu muuqato, hal meel ayaad ka heli kartaa.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-[#A78BFA]/30">
                <h3 className="font-['Poppins'] text-lg font-semibold text-[#24134D]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111827]/80">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Build - Design - Grow */}
      <section className="py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.title} className="border-l-4 border-[#A78BFA] pl-5">
              <h3 className="font-['Poppins'] text-2xl font-bold text-[#24134D]">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-[#111827]/80">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#24134D] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <h2 className="max-w-xl font-['Poppins'] text-2xl font-bold text-white sm:text-3xl">
            Ma rabtaa website ama system cusub? Nala hadal maanta.
          </h2>
          <Link
            to="/contact"
            className="rounded-full bg-white px-7 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-[#24134D] transition hover:bg-[#A78BFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            La xiriir
          </Link>
        </div>
      </section>
    </main>
  );
}