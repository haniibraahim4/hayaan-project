
import { useState } from "react";
import { CONTACT } from "../contactInfo";

const inputClass =
  "mt-2 w-full rounded-xl border border-[#A78BFA]/50 bg-white px-4 py-3 text-[#111827] outline-none transition focus:border-[#3925A5] focus:ring-2 focus:ring-[#A78BFA]/40";

const Icon = ({ d }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Fariinta waxay ku furmaysaa WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault();

    const text =
      `Salaan, waxaan ahay ${form.name}.\n` +
      `Email: ${form.email}\n` +
      `Mawduuc: ${form.subject}\n` +
      `Fariin: ${form.message}`;

    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  };

  // Contact cards
  const cards = [
    {
      label: "Email",
      value: CONTACT.email,
      note: "Waan ku jawaabi doonaa dhawaan",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT.email}`,
      icon: "M4 6h16v12H4zM4 7l8 6 8-6",
    },
    {
      label: "Taleefan / WhatsApp",
      value: CONTACT.phone,
      note: CONTACT.hours,
      href: `https://wa.me/${CONTACT.whatsapp}`,
      icon:
        "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z",
    },
    {
      label: "Location",
      value: CONTACT.address,
      icon:
        "M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11zM12 12a2 2 0 100-4 2 2 0 000 4z",
    },
  ];

  return (
    <main className="bg-white font-['Inter'] text-[#111827]">
      <section className="bg-[#F5F3FF] pb-20 pt-36">
        <div className="mx-auto max-w-6xl px-6">

          {/* Page Heading */}
          <h1 className="text-center font-['Poppins'] text-3xl font-bold sm:text-4xl lg:text-[44px]">
            Ma u baahan tahay caawimaad? La xiriir
          </h1>

          <div className="mt-14 grid items-start gap-10 lg:grid-cols-2">

            {/* Left Side */}
            <div>
              <h2 className="font-['Poppins'] text-2xl font-bold text-[#24134D] sm:text-3xl">
                Diyaar ma u tahay inaad mashruucaaga bilowdo?
              </h2>

              <p className="mt-4 max-w-md leading-relaxed text-[#111827]/80">
                Noo sheeg waxaad rabto in aan kuu dhisno,
                waanan kuu soo jawaabi doonaa si degdeg ah.
              </p>

              {/* Contact Information */}
              <div className="mt-8 space-y-4">
                {cards.map((c) => {
                  const Body = (
                    <div className="flex items-start gap-4 rounded-2xl bg-white p-5 ring-1 ring-[#A78BFA]/30 transition hover:ring-[#3925A5]">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F5F3FF] text-[#3925A5]">
                        <Icon d={c.icon} />
                      </span>

                      <div>
                        <p className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#3925A5]">
                          {c.label}
                        </p>

                        <p className="font-semibold break-all">
                          {c.value}
                        </p>

                        {c.note && (
                          <p className="text-sm text-[#111827]/60">
                            {c.note}
                          </p>
                        )}
                      </div>
                    </div>
                  );

                  return c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      {Body}
                    </a>
                  ) : (
                    <div key={c.label}>{Body}</div>
                  );
                })}
              </div>
            </div>

            {/* Right Side: Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl bg-white p-6 shadow-lg ring-1 ring-[#A78BFA]/30 sm:p-8"
            >
              <div>
                <h2 className="font-['Poppins'] text-2xl font-bold text-[#24134D]">
                  Bilow mashruucaaga
                </h2>

                <p className="mt-1 text-sm text-[#111827]/70">
                  Noo sheeg mashruucaaga, waxaan kuu soo jeedin doonaa
                  xal ku habboon.
                </p>
              </div>

              {/* Name */}
              <label className="block font-['Plus_Jakarta_Sans'] text-sm font-semibold">
                Magacaaga oo dhan

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={update}
                  required
                  placeholder="Geli magacaaga"
                  className={inputClass}
                />
              </label>

              {/* Email */}
              <label className="block font-['Plus_Jakarta_Sans'] text-sm font-semibold">
                Email

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={update}
                  required
                  placeholder="example@gmail.com"
                  className={inputClass}
                />
              </label>

              {/* Subject */}
              <label className="block font-['Plus_Jakarta_Sans'] text-sm font-semibold">
                Mawduuca

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={update}
                  required
                  placeholder="Mawduuca fariintaada"
                  className={inputClass}
                />
              </label>

              {/* Message */}
              <label className="block font-['Plus_Jakarta_Sans'] text-sm font-semibold">
                Fariinta

                <textarea
                  name="message"
                  value={form.message}
                  onChange={update}
                  required
                  rows={5}
                  placeholder="Noo sheeg mashruucaaga..."
                  className={inputClass}
                />
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-full bg-[#3925A5] py-3 font-['Plus_Jakarta_Sans'] font-semibold text-white transition hover:bg-[#A78BFA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3925A5]"
              >
                Dir fariinta
              </button>

              <p className="text-center text-xs text-[#111827]/60">
                Macluumaadkaaga waa ammaan, lagana wadaagi mayno cid kale.
                Fariintu waxay ku furmaysaa WhatsApp.
              </p>
            </form>

          </div>
        </div>
      </section>
    </main>
  );
}
