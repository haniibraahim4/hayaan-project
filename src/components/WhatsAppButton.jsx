import { useEffect, useState } from "react";
import { CONTACT } from "../contactInfo";

/* ===== HALKAN BEDDEL QORAALKA ===== */
const TEAM_NAME = "Hayaan Support";
const STATUS = "Badanaa waa ay jawaabaan si degdeg ah";
const GREETING = "Assalamu Alaikum! 👋";
const TEXT =
  "Ma rabtaa website, app ama system cusub? Su'aalo ma ka qabtaa adeegyadeenna? Waxaan halkan u joognaa inaan ku caawinno!";
const FIRST_MESSAGE = "Assalamu Alaikum Team Hayaan Web and Design. Waxaan rabaa inaan wax ka ogaado adeegyadiinna iyo qiimaha. Fadlan ii soo jawaab.";

const WaIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const href = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(FIRST_MESSAGE)}`;

  // Esc ayaa xidha
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-['Inter']">
      {/* Kaarka sheekada */}
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp chat"
          className="relative w-[calc(100vw-3rem)] max-w-sm rounded-3xl bg-white p-5 shadow-2xl ring-1 ring-[#A78BFA]/30"
        >
          <button
            onClick={() => setOpen(false)}
            aria-label="Xidh"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F3FF] text-[#24134D] transition hover:bg-[#A78BFA]/30"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <div className="flex items-center gap-3 pr-8">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
              <WaIcon className="h-7 w-7" />
            </span>
            <div>
              <p className="font-['Poppins'] font-semibold text-[#111827]">{TEAM_NAME}</p>
              <p className="text-xs text-[#111827]/60">{STATUS}</p>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-[#F5F3FF] p-4">
            <p className="font-['Poppins'] font-semibold text-[#24134D]">{GREETING}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#111827]/80">{TEXT}</p>
          </div>

          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-3 font-['Plus_Jakarta_Sans'] font-semibold text-white transition hover:bg-[#1fb857] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
          >
            <WaIcon className="h-5 w-5" />
            Start Chat
          </a>

          {/* Fallaadhka yar */}
          <span className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 bg-white ring-1 ring-[#A78BFA]/30 [clip-path:polygon(100%_0,100%_100%,0_100%)]" aria-hidden="true" />
        </div>
      )}

      {/* Badhanka */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Xidh WhatsApp" : "Fur WhatsApp"}
        aria-expanded={open}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] sm:h-16 sm:w-16"
      >
        {!open && (
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 motion-safe:animate-ping" aria-hidden="true" />
        )}
        <WaIcon className="relative h-8 w-8 sm:h-9 sm:w-9" />
        <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-[#00C853]" aria-hidden="true" />
      </button>
    </div>
  );
}