import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CircleCheck,
  Palette,
  Globe,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";

export const services = [
  {
    slug: "branding",
    icon: Palette,
    title: "Graphic Design",
    // popular: true,
    image: "/services/graphic-design.jpg",
    description:
      "Logos, brand identity and marketing designs that make your business look professional and memorable.",
    features: [
      "Logo & Brand Identity",
      "Posters, Flyers & Social Media",
      "Business Cards & Print",
    ],
    overview:
      "We build a look for your business that people recognise instantly. From the logo to every poster and social media post, everything follows one clear style so customers trust you faster.",
    process: [
      "Brief & research",
      "Concepts & sketches",
      "Revisions with you",
      "Final files delivered",
    ],
  },
  {
    slug: "website",
    icon: Globe,
    title: "Web Development",
    image: "/services/web-development.jpg",
    description:
      "Fast, responsive and secure websites built to present your business and bring in customers.",
    features: [
      "Business & Portfolio Websites",
      "E-commerce Stores",
      "SEO & Contact Integration",
    ],
    overview:
      "Your website works as your shop window 24/7. We build it fast, mobile-friendly and secure, with contact forms, WhatsApp links and search-engine basics already set up.",
    process: [
      "Plan & sitemap",
      "Design",
      "Development & testing",
      "Launch & support",
    ],
  },
  {
    slug: "systems",
    icon: LayoutDashboard,
    title: "Management Systems",
    image: "/services/management-systems.jpg",
    description:
      "Custom systems that organise your daily work, from records and users to reports and payments.",
    features: [
      "Role-based Access & Admin Dashboard",
      "Database & REST API",
      "Reports & Analytics",
    ],
    overview:
      "Stop using paper and scattered spreadsheets. We build a system for your exact workflow: staff logins, records, invoices and reports in one dashboard.",
    process: [
      "Understand your workflow",
      "Database design",
      "Build dashboard",
      "Training & handover",
    ],
  },
  {
    slug: "mobile-app",
    icon: Smartphone,
    title: "App Development",
    image: "/services/app-development.jpg",
    description:
      "Mobile and web apps that are simple to use and connect directly to your business system.",
    features: [
      "Android & iOS Apps",
      "Progressive Web Apps",
      "Notifications & Payments",
    ],
    overview:
      "We turn your idea into an app your customers install and actually use, connected to your database so orders, users and payments stay in sync.",
    process: [
      "Requirements",
      "UI design",
      "Build & test",
      "Publish & maintain",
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
      { threshold: 0.1 },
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
      className="scroll-mt-20 bg-[#F5F3FF] px-6 py-20 font-['Inter'] text-[#111827]"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Heading */}
        <div
          className={`mx-auto mb-14 max-w-2xl text-center transition-all duration-700 motion-reduce:transition-none motion-reduce:transform-none ${reveal}`}
        >
          <h2 className="mb-3 mt-0 font-['Poppins'] text-4xl font-bold leading-tight text-[#111827]"></h2>
          <h2 className="mb-3 mt-4 font-['Poppins'] text-4xl font-bold leading-tight text-[#111827]">
            Check Our <span className="text-[#3925A5]">Services</span>
          </h2>
          <p className="leading-relaxed text-[#111827]/70">
            Four services, one team. We design it, build it and keep it running.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
          {services.map(
            (
              { icon: Icon, title, description, features, popular, slug },
              i,
            ) => (
              <article
                key={slug}
                style={{
                  transitionDelay:
                    visible && !settled ? `${0.1 + i * 0.1}s` : "0s",
                }}
                className={`group relative flex flex-col rounded-xl border border-[#A78BFA]/25 bg-[#24134D] px-6 py-8 text-white transition-all ease-out hover:-translate-y-1.5 hover:border-[#A78BFA] hover:bg-[#2D1A63] motion-reduce:transition-none motion-reduce:transform-none ${speed} ${reveal}`}
              >
                {popular && (
                  <span className="absolute right-4 top-4 rounded-full bg-[#A78BFA] px-2.5 py-0.5 font-['Plus_Jakarta_Sans'] text-[10px] font-bold text-[#24134D]">
                    Popular
                  </span>
                )}

                <div className="flex h-[50px] w-[50px] items-center justify-center rounded-xl bg-[#A78BFA]/20 text-[#A78BFA] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={24} />
                </div>

                <h3 className="mb-2 mt-5 font-['Poppins'] text-xl font-semibold text-white">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-[#F5F3FF]/70">
                  {description}
                </p>

                <ul className="mt-5 grid gap-2.5 text-sm">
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

                <Link
                  to={`/services/${slug}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#A78BFA] hover:text-white"
                >
                  Explore Service
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
