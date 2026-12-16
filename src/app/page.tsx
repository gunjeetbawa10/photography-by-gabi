"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Camera,
  Check,
  Heart,
  MapPin,
  Phone,
  Sparkles,
  Star,
} from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const SESSIONS = [
  {
    id: "newborn",
    tab: "Newborn & Studio",
    title: "Unrushed, warm studio mornings in Radyr.",
    desc: "Our quiet Cardiff studio is heated, stocked with soft natural knits, and timed entirely around your baby. No forced poses — just sleepy curls, tiny hands, and calm family portraits you will frame for life.",
    guide: "Sessions from £195 · Full Digital Gallery Included",
    image: "/images/gabi-hero.jpg",
  },
  {
    id: "weddings",
    tab: "Welsh Weddings",
    title: "Golden light across South Wales & intimate vows.",
    desc: "From manor houses in the Vale of Glamorgan to quiet Cardiff registry celebrations, we blend into your guest list and catch the wind-swept laughter and unscripted tears.",
    guide: "Half & Full Day Coverage · Online Heirloom Gallery",
    image: "/images/gabi-editorial.jpg",
  },
  {
    id: "family",
    tab: "Family & Maternity",
    title: "Real connection before the season passes.",
    desc: "Walk through sunlit Welsh meadows or relax in our natural-light studio. We keep kids giggling and parents comfortable so everyone looks effortlessly like themselves.",
    guide: "Outdoor or Studio · Prints & Wall Art Available",
    image: "/images/gabi-hero.jpg",
  },
];

export default function GabiHome() {
  const [activeTab, setActiveTab] = useState("newborn");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", session: "Newborn & Studio", date: "" });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProg } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroProg, [0, 1], ["0%", "16%"]);
  const floatCardY = useTransform(heroProg, [0, 1], ["0%", "-25%"]);

  const current = SESSIONS.find((s) => s.id === activeTab) ?? SESSIONS[0];

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2B2522]">
      {/* Scroll Progress Ribbon */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-[#C88A78]"
      />

      {/* Editorial Header */}
      <header className="sticky top-0 z-50 border-b border-[#2B2522]/10 bg-[#FAF6F0]/85 backdrop-blur-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <a href="#" className="flex flex-col">
            <span className="font-serif text-2xl font-medium tracking-tight text-[#2B2522]">
              Photography by Gabi
            </span>
            <span className="text-[10px] uppercase tracking-[0.26em] text-[#5C6F5E]">
              Radyr, Cardiff · South Wales
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.18em] text-[#2B2522]/70 md:flex">
            <a href="#sessions" className="transition hover:text-[#C88A78]">
              Sessions
            </a>
            <a href="#story" className="transition hover:text-[#C88A78]">
              The Studio
            </a>
            <a href="#book" className="transition hover:text-[#C88A78]">
              Book a Date
            </a>
          </nav>

          <a
            href="#book"
            className="rounded-full bg-[#2B2522] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF6F0] transition hover:bg-[#5C6F5E]"
          >
            Reserve Session
          </a>
        </div>
      </header>

      {/* Parallax Editorial Hero */}
      <section ref={heroRef} className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#5C6F5E]/25 bg-white/75 px-4 py-1.5 text-xs font-medium text-[#5C6F5E]"
              >
                <Star className="h-3.5 w-3.5 fill-[#C88A78] text-[#C88A78]" />
                <span>5.0★ · 31 Verified Google Reviews in Cardiff</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.08, ease: EASE }}
                className="mt-6 font-serif text-5xl leading-[1.03] font-normal tracking-tight sm:text-7xl"
              >
                Soft light, quiet joy, and portraits that{" "}
                <span className="italic text-[#C88A78]">feel like home</span>.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.16, ease: EASE }}
                className="mt-6 max-w-lg text-base leading-relaxed text-[#2B2522]/75"
              >
                From sleepy newborn mornings in our Radyr studio to golden-hour
                weddings across Cardiff and South Wales, every session is
                unhurried, natural, and gently guided.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.24, ease: EASE }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#book"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#C88A78] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] transition hover:bg-[#b57765]"
                >
                  Check Studio Availability
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href="https://instagram.com/photographybygabi_wales"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#2B2522]/20 px-6 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#2B2522] transition hover:border-[#C88A78]"
                >
                  <Camera className="h-4 w-4 text-[#C88A78]" />
                  @photographybygabi_wales
                </a>
              </motion.div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="overflow-hidden rounded-[2.25rem] border border-[#2B2522]/10 shadow-2xl shadow-[#2B2522]/10">
                <motion.img
                  style={{ y: heroImgY }}
                  src="/images/gabi-hero.jpg"
                  alt="Warm sunlit newborn and family portrait in Cardiff studio"
                  className="aspect-[4/3] w-full scale-105 object-cover"
                />
              </div>

              <motion.div
                style={{ y: floatCardY }}
                className="absolute -bottom-6 left-6 rounded-2xl border border-[#2B2522]/10 bg-white/95 p-5 shadow-xl backdrop-blur-md sm:left-8"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#5C6F5E]/15 text-[#5C6F5E]">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-serif text-xl font-medium">
                      1 Penrhos, Radyr
                    </p>
                    <p className="text-xs text-[#2B2522]/60">
                      Private Natural-Light Studio · CF15 8RJ
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Sessions Switcher */}
      <section id="sessions" className="bg-[#EFE9DF] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C6F5E]">
                Curated Experiences
              </span>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Every chapter, photographed with patience.
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 rounded-full border border-[#2B2522]/10 bg-[#FAF6F0] p-1.5">
              {SESSIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveTab(s.id)}
                  className={`rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    activeTab === s.id
                      ? "bg-[#2B2522] text-[#FAF6F0]"
                      : "text-[#2B2522]/65 hover:text-[#2B2522]"
                  }`}
                >
                  {s.tab}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="mt-14 grid items-center gap-10 lg:grid-cols-12"
            >
              <div className="overflow-hidden rounded-[2rem] border border-[#2B2522]/10 lg:col-span-7">
                <img
                  src={current.image}
                  alt={current.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className="rounded-[2rem] border border-[#2B2522]/10 bg-[#FAF6F0] p-8 sm:p-10 lg:col-span-5">
                <Sparkles className="h-5 w-5 text-[#C88A78]" />
                <h3 className="mt-5 font-serif text-3xl font-normal">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#2B2522]/75">
                  {current.desc}
                </p>
                <p className="mt-6 border-t border-[#2B2522]/10 pt-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#5C6F5E]">
                  {current.guide}
                </p>
                <a
                  href="#book"
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C88A78] underline underline-offset-4"
                >
                  Enquire for this session <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Studio Story & Reviews */}
      <section id="story" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote:
                  "Gabi made our newborn shoot feel so peaceful. She took all the time in the world for feeds and cuddles, and every single photograph brought tears to our eyes.",
                who: "Cardiff Parents · Newborn Session",
              },
              {
                quote:
                  "We usually hate being in front of a camera, yet Gabi had us laughing within five minutes. Our Welsh wedding gallery looks straight out of a magazine.",
                who: "South Wales Couple · Wedding",
              },
              {
                quote:
                  "Five stars is not enough. Warm studio, gorgeous natural tones, and fast delivery. We come back every year for our family portraits.",
                who: "Radyr Family · Annual Portraits",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: EASE }}
                className="flex flex-col justify-between rounded-3xl border border-[#2B2522]/10 bg-white/80 p-8"
              >
                <div>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-[#C88A78] text-[#C88A78]"
                      />
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#2B2522]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#2B2522]/10 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#5C6F5E]">
                  {item.who}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="book" className="border-t border-[#2B2522]/10 bg-[#2B2522] py-24 text-[#FAF6F0]">
        <div className="mx-auto max-w-4xl px-6 lg:px-10">
          <div className="text-center">
            <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#C88A78]">
              <Calendar className="h-3.5 w-3.5" /> Radyr, Cardiff · CF15 8RJ
            </span>
            <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
              Let&apos;s plan your session.
            </h2>
            <p className="mt-3 text-sm text-[#FAF6F0]/70">
              Call or text{" "}
              <a href="tel:+447802482976" className="text-[#C88A78] underline">
                +44 7802 482976
              </a>{" "}
              or message{" "}
              <a
                href="https://instagram.com/photographybygabi_wales"
                target="_blank"
                rel="noreferrer"
                className="text-[#C88A78] underline"
              >
                @photographybygabi_wales
              </a>
              .
            </p>
          </div>

          <div className="mt-10 rounded-[2rem] border border-white/10 bg-[#352E2A] p-8 sm:p-10">
            {sent ? (
              <div className="py-8 text-center">
                <Check className="mx-auto h-10 w-10 text-[#C88A78]" />
                <h3 className="mt-4 font-serif text-3xl">
                  Enquiry sent, {form.name}!
                </h3>
                <p className="mt-2 text-sm text-[#FAF6F0]/75">
                  Gabi will reply shortly on {form.phone} with studio dates and
                  pricing for {form.session}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="grid gap-5 sm:grid-cols-2"
              >
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#2B2522] px-4 py-3.5 text-sm text-[#FAF6F0] outline-none focus:border-[#C88A78]"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#2B2522] px-4 py-3.5 text-sm text-[#FAF6F0] outline-none focus:border-[#C88A78]"
                />
                <select
                  value={form.session}
                  onChange={(e) =>
                    setForm({ ...form, session: e.target.value })
                  }
                  className="rounded-xl border border-white/15 bg-[#2B2522] px-4 py-3.5 text-sm text-[#FAF6F0] outline-none focus:border-[#C88A78]"
                >
                  <option>Newborn & Studio</option>
                  <option>Welsh Wedding Coverage</option>
                  <option>Family & Maternity</option>
                </select>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="rounded-xl border border-white/15 bg-[#2B2522] px-4 py-3.5 text-sm text-[#FAF6F0] outline-none focus:border-[#C88A78]"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#C88A78] py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] transition hover:bg-[#d89885] sm:col-span-2"
                >
                  Send Studio Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-[#231E1C] py-8 text-xs text-[#FAF6F0]/55">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-10">
          <p>© {new Date().getFullYear()} Photography by Gabi · Cardiff, Wales</p>
          <p className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#C88A78]" /> 1 Penrhos, Radyr CF15 8RJ
            </span>
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-[#C88A78]" /> +44 7802 482976
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}
