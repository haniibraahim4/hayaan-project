import { useEffect, useRef, useState } from "react";
import {
  Palette,
  Globe,
  LayoutDashboard,
  Smartphone,
  ArrowRight,
  CircleCheck,
} from "lucide-react";

/*
  index.html <head> fonts:
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Plus+Jakarta+Sans:wght@600;700&family=Poppins:wght@600;700&display=swap" rel="stylesheet">

  HAYAAN colors
  Deep Purple #24134D | Royal Purple #3925A5 | Navy #111827
  Light Purple #A78BFA | Soft Background #F5F3FF | White #FFFFFF
*/

const services = [
  {
    icon: Palette,
    title: "Graphic Design",
    popular: true,
    description:
      "Logos, brand identity and marketing designs that make your business look professional and memorable.",
    features: [
      "Logo & Brand Identity",
      "Posters, Flyers & Social Media",
      "Business Cards & Print",
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Fast, responsive and secure websites built to present your business and bring in customers.",
    features: [
      "Business & Portfolio Websites",
      "E-commerce Stores",
      "SEO & Contact Integration",
    ],
  },
  {
    icon: LayoutDashboard,
    title: "Management Systems",
    description:
      "Custom systems that organise your daily work, from records and users to reports and payments.",
    features: [
      "Role-based Access & Admin Dashboard",
      "Database & REST API",
      "Reports & Analytics",
    ],
  },
  {
    icon: Smartphone,
    title: "App Development",
    description:
      "Mobile and web apps that are simple to use and connect directly to your business system.",
    features: [
      "Android & iOS Apps",
      "Progressive Web Apps",
      "Notifications & Payments",
    ],
  },
];

export default function Services() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setSettled(true), 1500);
    return () => clearTimeout(t);
  }, [visible]);

  const reveal = visible
    ? "opacity-100 translate-y-0"
    : "opacity-0 translate-y-7";
  const speed = settled ? "duration-200" : "duration-700";

  return (
    <section
      ref={ref}
      id="services"
      className="bg-[#F5F3FF] px-6 py-20 font-['Inter'] text-[#111827]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Heading */}
        <div
          className={`mx-auto mb-14 max-w-2xl text-center transition-all duration-700 motion-reduce:transition-none motion-reduce:transform-none ${reveal}`}
        >
          <span className="inline-block rounded-full border border-[#A78BFA]/50 bg-white px-4 py-1 font-['Plus_Jakarta_Sans'] text-xs font-bold text-[#3925A5]">
            Services
          </span>
          <h2 className="mb-3 mt-4 font-['Poppins'] text-4xl font-bold leading-tight text-[#111827]">
            Check Our <span className="text-[#3925A5]">Services</span>
          </h2>
          <p className="leading-relaxed text-[#111827]/70">
            Four services, one team. We design it, build it and keep it running.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map(
            ({ icon: Icon, title, description, features, popular }, i) => (
              <article
                key={title}
                style={{
                  transitionDelay:
                    visible && !settled ? `${0.15 + i * 0.12}s` : "0s",
                }}
                className={`group relative flex flex-col rounded-xl border border-[#A78BFA]/25 bg-[#24134D] px-6 py-7 text-white transition-all ease-out hover:-translate-y-1.5 hover:border-[#A78BFA] hover:bg-[#2D1A63] motion-reduce:transition-none motion-reduce:transform-none ${speed} ${reveal}`}
              >
                {popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-[#A78BFA] px-2.5 py-0.5 font-['Plus_Jakarta_Sans'] text-[10px] font-bold text-[#24134D] motion-safe:animate-pulse">
                    Popular
                  </span>
                )}

                <div className="flex h-[52px] w-[52px] items-center justify-center rounded-[10px] bg-[#A78BFA]/20 text-[#A78BFA] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 motion-reduce:transition-none">
                  <Icon size={26} />
                </div>

                <h3 className="mb-2 mt-5 font-['Poppins'] text-[19px] font-semibold text-white">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5F3FF]/70">
                  {description}
                </p>

                <ul className="mt-5 grid gap-2.5 text-[13.5px]">
                  {features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-[#F5F3FF]"
                    >
                      <CircleCheck
                        size={16}
                        className="mt-0.5 shrink-0 text-[#A78BFA]"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#A78BFA] hover:text-white"
                >
                  Explore Service
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </a>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
