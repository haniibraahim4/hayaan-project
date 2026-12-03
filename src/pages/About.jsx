import { Link } from "react-router-dom";
import { TEAM } from "../teamData";

/* Kooxda waxaa laga beddelaa  src/teamData.js */

const STEPS = [
  { title: "Build", text: "Waxaan dhisnaa website ama system si ay u shaqeyso, u ammaan badan tahay, oo u fudud tahay." },
  { title: "Design", text: "Waxaan u naqshadeynaa brand-kaaga qaab nadiif ah oo xirfad leh." },
  { title: "Grow", text: "Waxaan kaa caawinaa inaad helo macaamiil badan, oo aad ganacsigaaga ku koriso." },
];

const WHY = [
  { title: "Casri", text: "Waxaan isticmaalnaa tignoolajiyada casriga ah sida React iyo Tailwind." },
  { title: "Fudud", text: "Naqshad nadiif ah oo macaamiishaadu si fudud u isticmaali karaan." },
  { title: "Taageero", text: "Waan ilaalinaa website-kaaga, waanan cusboonaysiinaa marka loo baahdo." },
];

const initials = (name) =>
  name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function About() {
  return (
    <main className="bg-white font-['Inter'] text-[#111827]">
      {/* Cinwaan */}
      <section className="bg-[#F5F3FF] pb-16 pt-36">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="font-['Poppins'] text-3xl font-bold sm:text-4xl lg:text-[44px]">Nagu saabsan</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#111827]/80">
            Koox yar oo dhisaysa mustaqbalka dijitaalka ah ee ganacsiyada.
          </p>
        </div>
      </section>

      {/* Waa kuma Hayaan */}
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-['Poppins'] text-2xl font-bold text-[#24134D] sm:text-3xl">Waa kuma Hayaan?</h2>
          <p className="mt-4 leading-relaxed text-[#111827]/80">
            Hayaan Web and Design waa shirkad dhisa website, apps iyo nidaamyo (systems) casri ah. Waxaan
            kaa caawinaa ganacsiyada inay online ku muuqdaan, shaqadooda fududeeyaan, oo koraan.
          </p>
        </div>
        <div className="space-y-6">
          <div className="border-l-4 border-[#A78BFA] pl-5">
            <h3 className="font-['Poppins'] text-xl font-semibold text-[#24134D]">Hadafkeenna</h3>
            <p className="mt-2 leading-relaxed text-[#111827]/80">
              Inaan ganacsiyada siino aaladaha dijitaalka ah ee ay ku koraan, tayo sare iyo qiimo macquul ah.
            </p>
          </div>
          <div className="border-l-4 border-[#3925A5] pl-5">
            <h3 className="font-['Poppins'] text-xl font-semibold text-[#24134D]">Aragtidayada</h3>
            <p className="mt-2 leading-relaxed text-[#111827]/80">
              Inaan noqono shirkadda ugu kalsoonida badan ee xalalka dijitaalka ah.
            </p>
          </div>
        </div>
      </section>

      {/* Build - Design - Grow */}
      <section className="bg-[#F5F3FF] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-['Poppins'] text-2xl font-bold sm:text-3xl">Sida aan u shaqeyno</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <article key={s.title} className="rounded-2xl bg-white p-6 ring-1 ring-[#A78BFA]/30">
                <h3 className="font-['Poppins'] text-2xl font-bold text-[#3925A5]">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111827]/80">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Maxaa nagu doortay */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-['Poppins'] text-2xl font-bold sm:text-3xl">Maxaa nagu doortay?</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.title} className="border-l-4 border-[#A78BFA] pl-5">
              <h3 className="font-['Poppins'] text-xl font-semibold text-[#24134D]">{w.title}</h3>
              <p className="mt-2 leading-relaxed text-[#111827]/80">{w.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Kooxda */}
      <section className="bg-[#F5F3FF] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-['Poppins'] text-2xl font-bold sm:text-3xl">Kooxdayada</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {TEAM.map((m) => (
              <article key={m.name} className="rounded-2xl bg-white p-6 text-center ring-1 ring-[#A78BFA]/30">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#A78BFA] to-[#3925A5] font-['Poppins'] text-2xl font-bold text-white">
                  {initials(m.name)}
                </div>
                <h3 className="mt-4 font-['Poppins'] text-lg font-semibold text-[#24134D]">{m.name}</h3>
                <p className="text-sm text-[#111827]/70">{m.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#24134D] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <h2 className="max-w-xl font-['Poppins'] text-2xl font-bold text-white sm:text-3xl">
            Diyaar ma u tahay inaad mashruucaaga bilowdo?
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