import { Link } from "react-router-dom";
import { TEAM } from "../teamData";

const initials = (name) => name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function Team() {
  return (
    <main className="bg-white font-['Inter'] text-[#111827]">
      <section className="bg-[#F5F3FF] pb-16 pt-36">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="font-['Poppins'] text-3xl font-bold sm:text-4xl lg:text-[44px]">Kooxdayada</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#111827]/80">
            Dadka ku dhaqaajiya Hayaan Web and Design.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m) => (
            <article key={m.name} className="rounded-2xl bg-white p-8 text-center shadow-sm ring-1 ring-[#A78BFA]/30">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#A78BFA] to-[#3925A5] font-['Poppins'] text-3xl font-bold text-white">
                {initials(m.name)}
              </div>
              <h2 className="mt-5 font-['Poppins'] text-xl font-semibold text-[#24134D]">{m.name}</h2>
              <p className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#3925A5]">{m.role}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#111827]/80">{m.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#24134D] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <h2 className="max-w-xl font-['Poppins'] text-2xl font-bold text-white sm:text-3xl">
            Ma rabtaa inaad nala shaqeyso? Nala soo xiriir.
          </h2>
          <Link
            to="/contact"
            className="rounded-full bg-white px-7 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-[#24134D] transition hover:bg-[#A78BFA]"
          >
            La xiriir
          </Link>
        </div>
      </section>
    </main>
  );
}