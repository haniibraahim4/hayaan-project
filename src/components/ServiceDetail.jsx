import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import { services } from "../pages/Services.jsx";


function ServiceImage({ src, alt, Icon }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="flex h-full min-h-[360px] w-full items-center justify-center rounded-2xl bg-gradient-to-br from-[#24134D] to-[#3925A5] text-[#A78BFA]">
        <Icon size={96} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className="h-full min-h-[360px] w-full rounded-2xl object-cover"
    />
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return (
      <main className="min-h-screen bg-white px-6 pb-20 pt-40 text-center font-['Inter'] text-[#111827]">
        <h1 className="font-['Poppins'] text-3xl font-bold">
          Service not found
        </h1>
        <Link
          to="/#services"
          className="mt-6 inline-block font-['Plus_Jakarta_Sans'] font-semibold text-[#3925A5] hover:text-[#A78BFA]"
        >
          Back to services
        </Link>
      </main>
    );
  }

  const {
    icon: Icon,
    title,
    description,
    features,
    overview,
    process,
    image,
  } = service;
  const others = services.filter((s) => s.slug !== slug);

  return (
    <main className="min-h-screen bg-white px-6 pb-20 pt-32 font-['Inter'] text-[#111827]">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/#services"
          className="mb-8 inline-flex items-center gap-2 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#3925A5] hover:text-[#A78BFA]"
        >
          <ArrowLeft size={16} /> All services
        </Link>

        {/* Sawir (bidix) + Information (midig) */}
        <div className="grid items-stretch gap-10 lg:grid-cols-2">
          {/* IMAGE */}
          <div className="lg:sticky lg:top-28 lg:self-start lg:h-[560px]">
            <ServiceImage src={image} alt={title} Icon={Icon} />
          </div>

          {/* INFORMATION */}
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#3925A5]">
              <Icon size={28} />
            </div>
            <h1 className="mt-5 font-['Poppins'] text-4xl font-bold">
              {title}
            </h1>
            <p className="mt-3 leading-relaxed text-[#111827]/75">
              {description}
            </p>

            <h2 className="mb-2 mt-8 font-['Poppins'] text-xl font-semibold">
              Overview
            </h2>
            <p className="leading-relaxed text-[#111827]/75">{overview}</p>

            <h2 className="mb-3 mt-8 font-['Poppins'] text-xl font-semibold">
              What you get
            </h2>
            <ul className="grid gap-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CircleCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-[#3925A5]"
                  />
                  {f}
                </li>
              ))}
            </ul>

            <h2 className="mb-3 mt-8 font-['Poppins'] text-xl font-semibold">
              How we work
            </h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {process.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#3925A5] font-['Plus_Jakarta_Sans'] text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm">{step}</span>
                </li>
              ))}
            </ol>

            <Link
              to="/contact"
              className="mt-10 inline-block rounded-full bg-[#3925A5] px-8 py-3 font-['Plus_Jakarta_Sans'] font-semibold text-white transition hover:bg-[#A78BFA] hover:text-[#24134D]"
            >
              Request this service
            </Link>
          </div>
        </div>

        {/* Other services */}
        <h2 className="mb-4 mt-20 font-['Poppins'] text-xl font-semibold">
          Other services
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {others.map(({ slug: s, icon: OIcon, title: t }) => (
            <Link
              key={s}
              to={`/services/${s}`}
              className="group flex items-center justify-between rounded-xl border border-[#A78BFA]/30 bg-[#F5F3FF] p-5 transition hover:border-[#A78BFA] hover:bg-white"
            >
              <span className="flex items-center gap-3 font-['Plus_Jakarta_Sans'] font-semibold">
                <OIcon size={20} className="text-[#3925A5]" />
                {t}
              </span>
              <ArrowRight
                size={16}
                className="text-[#3925A5] transition group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>
      </div>
       
    </main>
  );
}
