import { Link } from "react-router-dom";
import logo from "../assets/hayaan-logo-light-bg.svg";
import { CONTACT } from "../contactInfo";

const useful = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];
const services = [
  { to: "/services/website", label: "Website" },
  { to: "/services/mobile-app", label: "Mobile App" },
  { to: "/services/systems", label: "Systems" },
  { to: "/services/ui-ux", label: "UI/UX Design" },
  { to: "/services/branding", label: "Brand & Logo" },
];
const socials = [
  ["Facebook", CONTACT.social.facebook],
  ["Instagram", CONTACT.social.instagram],
  ["TikTok", CONTACT.social.tiktok],
  ["LinkedIn", CONTACT.social.linkedin],
];

const colTitle = "font-['Poppins'] text-base font-semibold text-[#24134D]";
const linkClass = "text-sm text-[#111827]/80 transition hover:text-[#3925A5]";

export default function Footer() {
  return (
    <footer className="border-t border-[#A78BFA]/30 bg-[#F5F3FF] font-['Inter'] text-[#111827]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/">
            <img src={logo} alt="Hayaan Web and Design" className="h-12 w-auto" />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#111827]/80">
            Waxaan dhisnaa website, apps iyo nidaamyo ganacsigaaga koriya.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {socials.map(([name, href]) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-[#A78BFA] px-3 py-1 text-xs font-semibold text-[#3925A5] transition hover:bg-white"
              >
                {name}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className={colTitle}>Useful links</h3>
          <ul className="mt-4 space-y-2">
            {useful.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={colTitle}>Our services</h3>
          <ul className="mt-4 space-y-2">
            {services.map((l) => (
              <li key={l.to}><Link to={l.to} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={colTitle}>La xiriir</h3>
          <ul className="mt-4 space-y-2 text-sm text-[#111827]/80">
            <li>{CONTACT.address}</li>
            <li><a href={`https://wa.me/${CONTACT.whatsapp}`} className="hover:text-[#3925A5]">{CONTACT.phone}</a></li>
            <li><a href={`mailto:${CONTACT.email}`} className="hover:text-[#3925A5]">{CONTACT.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#A78BFA]/30 py-5 text-center text-sm text-[#111827]/70">
        © {new Date().getFullYear()} Hayaan Web and Design. Xuquuqda oo dhan waa la ilaaliyay.
      </div>
    </footer>
  );
}