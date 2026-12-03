
import { useState } from "react";
import { Link } from "react-router-dom";
import { TEAM } from "../teamData";

export default function Team() {
  const [selected, setSelected] = useState(null);

  return (
    <main className="bg-white font-['Inter'] text-[#111827]">

      {/* HERO */}
      <section className="bg-[#F5F3FF] pb-20 pt-36">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <span className="rounded-full bg-white px-5 py-2 text-sm font-bold text-[#3925A5]">
            MEET OUR TEAM
          </span>

          <h1 className="mt-7 font-['Poppins'] text-4xl font-bold text-[#24134D] sm:text-6xl">
            The People Behind Hayaan
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
            Dadka hal-abuurka, xirfadda iyo dadaalka ku dhisa
            mustaqbalka Hayaan Web and Design.
          </p>
        </div>
      </section>

      {/* TEAM CARDS */}
      <section className="mx-auto max-w-6xl px-6 py-24">

        <div className="mb-12 flex items-end justify-between">
          <div>
            <span className="font-bold uppercase tracking-widest text-[#8062D6]">
              Our People
            </span>
            <h2 className="mt-3 font-['Poppins'] text-3xl font-bold text-[#24134D]">
              Meet the Team
            </h2>
          </div>

          <p className="hidden text-sm text-gray-500 sm:block">
            Click a profile to discover more ↗
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((m, index) => (
            <article
              key={m.name}
              className="group overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* IMAGE */}
              <button
                onClick={() => setSelected(m)}
                className="relative block w-full overflow-hidden text-left"
                aria-label={`View ${m.name}'s profile`}
              >
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-[330px] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl text-[#3925A5] shadow-lg transition group-hover:bg-[#3925A5] group-hover:text-white">
                  ↗
                </span>
              </button>

              {/* INFO */}
              <div className="p-7">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8062D6]">
                  Team Member 0{index + 1}
                </span>

                <h3 className="mt-3 font-['Poppins'] text-xl font-bold text-[#24134D]">
                  {m.name}
                </h3>

                <p className="mt-1 font-semibold text-[#3925A5]">
                  {m.role}
                </p>

                <p className="mt-4 line-clamp-2 text-sm leading-7 text-gray-500">
                  {m.bio}
                </p>

                {/* SOCIAL MEDIA */}
                <div className="mt-6 flex gap-3 border-t border-gray-100 pt-5">
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                      onClick={(e) => e.stopPropagation()}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F3FF] text-sm font-bold text-[#3925A5] transition hover:bg-[#3925A5] hover:text-white"
                    >
                      in
                    </a>
                  )}

                  {m.instagram && (
                    <a
                      href={m.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Instagram"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F3FF] text-sm font-bold text-[#3925A5] transition hover:bg-[#3925A5] hover:text-white"
                    >
                      IG
                    </a>
                  )}

                  {m.facebook && (
                    <a
                      href={m.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Facebook"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F3FF] text-sm font-bold text-[#3925A5] transition hover:bg-[#3925A5] hover:text-white"
                    >
                      f
                    </a>
                  )}

                  <button
                    onClick={() => setSelected(m)}
                    className="ml-auto text-sm font-bold text-[#3925A5] hover:text-[#8062D6]"
                  >
                    View Profile →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROFILE MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120A2B]/80 p-5 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.name} profile`}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close profile"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-[#24134D] shadow"
            >
              ×
            </button>

            <img
              src={selected.image}
              alt={selected.name}
              className="h-[300px] w-full object-cover md:h-full"
            />

            <div className="flex flex-col justify-center p-8">
              <span className="text-sm font-bold uppercase tracking-widest text-[#8062D6]">
                Hayaan Team
              </span>

              <h2 className="mt-4 font-['Poppins'] text-3xl font-bold text-[#24134D]">
                {selected.name}
              </h2>

              <p className="mt-2 font-semibold text-[#3925A5]">
                {selected.role}
              </p>

              <p className="mt-5 leading-8 text-gray-600">
                {selected.bio}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {[
                  ["LinkedIn", selected.linkedin],
                  ["Instagram", selected.instagram],
                  ["Facebook", selected.facebook],
                ].map(([label, url]) =>
                  url ? (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-[#F5F3FF] px-4 py-2 text-sm font-semibold text-[#3925A5] hover:bg-[#3925A5] hover:text-white"
                    >
                      {label}
                    </a>
                  ) : null
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA */}
      <section className="bg-[#24134D] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-['Poppins'] text-2xl font-bold text-white sm:text-3xl">
              Want to join our journey?
            </h2>
            <p className="mt-3 text-white/70">
              Aan wada abuurno waxyaabo waaweyn.
            </p>
          </div>

          <Link
            to="/contact"
            className="rounded-full bg-white px-8 py-3 font-semibold text-[#24134D] transition hover:bg-[#A78BFA]"
          >
            La xiriir →
          </Link>
        </div>
      </section>

    </main>
  );
}
