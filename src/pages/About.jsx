
import { useState } from "react";
import { Link } from "react-router-dom";
import { TEAM } from "../teamData";

const services = [
  {
    icon: "⌘",
    title: "Web Development",
    text: "Modern, responsive and professional websites for your business.",
  },
  {
    icon: "✳",
    title: "UI/UX Design",
    text: "Beautiful and user-friendly digital experiences.",
  },
  {
    icon: "◈",
    title: "Graphic Design",
    text: "Creative visual designs that make your brand stand out.",
  },
  {
    icon: "↗",
    title: "Digital Solutions",
    text: "Smart technology solutions for business growth.",
  },
];

const process = [
  ["01", "Discover", "We understand your goals and project requirements."],
  ["02", "Design", "We create beautiful and meaningful designs."],
  ["03", "Develop", "We build your project using modern technology."],
  ["04", "Deliver", "We launch your project and support your growth."],
];

const initials = (name) =>
  name.split(" ").map((word) => word[0]).join("").slice(0, 2).toUpperCase();

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <main className="overflow-hidden bg-white text-[#111827]">

      {/* HERO */}
      <section className="relative bg-[#F5F3FF] pb-20 pt-36">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">

          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-[#3925A5] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#A78BFA]" />
              ABOUT HAYAAN
            </span>

            <h1 className="mt-7 font-['Poppins'] text-4xl font-bold leading-tight text-[#24134D] sm:text-5xl lg:text-6xl">
              Turning Your Ideas Into
              <span className="text-[#8062D6]"> Digital Reality.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-gray-600">
              We help businesses grow through creative design,
              modern technology and innovative digital solutions.
              Your vision is our inspiration.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#who-we-are"
                className="rounded-full bg-[#3925A5] px-8 py-4 font-semibold text-white transition hover:bg-[#24134D]"
              >
                Discover More →
              </a>

              <Link
                to="/contact"
                className="rounded-full border border-[#3925A5] px-8 py-4 font-semibold text-[#3925A5] transition hover:bg-[#3925A5] hover:text-white"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
              alt="Creative team working together"
              className="h-[390px] w-full rounded-[30px] object-cover shadow-xl"
            />

            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                Our Philosophy
              </p>
              <p className="mt-1 font-['Poppins'] text-xl font-bold text-[#24134D]">
                Creativity & Quality
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section id="who-we-are" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-14 md:grid-cols-2">

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85"
              alt="Modern workspace"
              className="h-[420px] w-full rounded-[28px] object-cover"
            />

            <div className="absolute -bottom-5 right-5 rounded-2xl bg-[#24134D] px-7 py-5 text-white shadow-xl">
              <p className="text-2xl font-bold">HAYAAN</p>
              <p className="mt-1 text-sm text-white/70">Web & Design</p>
            </div>
          </div>

          <div>
            <span className="font-bold uppercase tracking-[3px] text-[#8062D6]">
              Who We Are
            </span>

            <h2 className="mt-4 font-['Poppins'] text-3xl font-bold leading-tight text-[#24134D] sm:text-4xl">
              We Create Digital Experiences That Matter.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Hayaan Web and Design waa shirkad ku takhasustay
              dhismaha websites, graphic design iyo digital solutions.
              Waxaan ganacsiyada ka caawinnaa inay helaan muuqaal
              online ah oo xirfad leh.
            </p>

            {expanded && (
              <div className="mt-4 space-y-4 leading-8 text-gray-600">
                <p>
                  Waxaan isku darnaa hal-abuur, technology iyo
                  fahamka baahida macaamiisha si aan u abuurno
                  adeegyo tayo sare leh.
                </p>
                <p>
                  Waxaan aaminsanahay in fikrad kasta ay leedahay
                  awood ay ku gaari karto guul marka lagu daro
                  qorshe wanaagsan iyo shaqo xirfad leh.
                </p>
              </div>
            )}

            <button
              onClick={() => setExpanded(!expanded)}
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#3925A5] px-7 py-3.5 font-semibold text-white transition hover:bg-[#24134D]"
            >
              {expanded ? "Read Less ↑" : "Read More →"}
            </button>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="bg-[#F5F3FF] py-24">
        <div className="mx-auto max-w-6xl px-6">

          <div className="mb-12 text-center">
            <span className="font-bold uppercase tracking-[3px] text-[#8062D6]">
              Our Purpose
            </span>
            <h2 className="mt-4 font-['Poppins'] text-3xl font-bold text-[#24134D] sm:text-4xl">
              Mission & Vision
            </h2>
          </div>

          <div className="grid gap-7 md:grid-cols-2">
            <article className="group rounded-3xl bg-[#24134D] p-9 text-white transition hover:-translate-y-2">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                ◎
              </div>
              <h3 className="mt-7 text-2xl font-bold">Our Mission</h3>
              <p className="mt-4 leading-8 text-white/70">
                Inaan ganacsiyada siino adeegyo dijitaal ah oo
                tayo sare leh, kana caawiya inay horumar sameeyaan.
              </p>
            </article>

            <article className="group rounded-3xl bg-white p-9 shadow-sm transition hover:-translate-y-2">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F3FF] text-3xl text-[#3925A5]">
                ✧
              </div>
              <h3 className="mt-7 text-2xl font-bold text-[#24134D]">
                Our Vision
              </h3>
              <p className="mt-4 leading-8 text-gray-600">
                Inaan noqono digital agency lagu kalsoon yahay,
                oo hormuud ka ah hal-abuurka iyo technology-ga.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="font-bold uppercase tracking-[3px] text-[#8062D6]">
              What We Do
            </span>
            <h2 className="mt-4 font-['Poppins'] text-3xl font-bold text-[#24134D] sm:text-4xl">
              Our Services
            </h2>
          </div>

          <p className="max-w-md leading-7 text-gray-500">
            Innovative digital services designed to help your
            business stand out and grow.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group rounded-3xl border border-purple-100 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#A78BFA] hover:shadow-xl"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F5F3FF] text-3xl font-bold text-[#3925A5] transition group-hover:bg-[#3925A5] group-hover:text-white">
                {service.icon}
              </div>

              <p className="mt-7 text-sm font-bold text-[#8062D6]">
                0{index + 1}
              </p>

              <h3 className="mt-2 text-lg font-bold text-[#24134D]">
                {service.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-500">
                {service.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* WORK PROCESS */}
      <section className="bg-[#24134D] py-24 text-white">
        <div className="mx-auto max-w-6xl px-6">

          <div className="text-center">
            <span className="font-bold uppercase tracking-[3px] text-purple-300">
              Our Process
            </span>
            <h2 className="mt-4 font-['Poppins'] text-3xl font-bold sm:text-4xl">
              How We Work
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([number, title, text]) => (
              <article key={number} className="border-t border-white/20 pt-7">
                <span className="text-4xl font-bold text-[#A78BFA]">
                  {number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-[#F5F3FF] py-24">
        <div className="mx-auto max-w-6xl px-6">

          <div className="text-center">
            <span className="font-bold uppercase tracking-[3px] text-[#8062D6]">
              Meet Our Team
            </span>
            <h2 className="mt-4 font-['Poppins'] text-3xl font-bold text-[#24134D] sm:text-4xl">
              The People Behind Hayaan
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-500">
              Hal-abuur, wada shaqeyn iyo xirfad ayaa ah
              waxa kooxdeena mideeya.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="rounded-3xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#A78BFA] to-[#3925A5] text-3xl font-bold text-white ring-4 ring-purple-100">
                  {initials(member.name)}
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#24134D]">
                  {member.name}
                </h3>

                <p className="mt-2 text-sm font-medium text-[#8062D6]">
                  {member.role}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[30px] bg-[#24134D] px-7 py-16 text-center text-white sm:px-16">

          <span className="font-bold uppercase tracking-[3px] text-purple-300">
            Let's Work Together
          </span>

          <h2 className="mx-auto mt-5 max-w-2xl font-['Poppins'] text-3xl font-bold sm:text-5xl">
            Ready to Build Something Amazing?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-8 text-white/70">
            Your next big idea starts here. Let's create
            something meaningful together.
          </p>

          <Link
            to="/contact"
            className="mt-8 inline-flex rounded-full bg-white px-9 py-4 font-bold text-[#24134D] transition hover:bg-[#A78BFA]"
          >
            Start Your Project →
          </Link>
        </div>
      </section>

    </main>
  );
}
