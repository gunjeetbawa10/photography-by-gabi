"use client";

import React, { useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const INDEX_ITEMS = [
  {
    num: "01",
    title: "Newborn & Studio Mornings",
    location: "1 Penrhos, Radyr · Cardiff",
    price: "From £195",
    image: "/images/gabi-hero.jpg",
    caption: "FIG. 01 — NATURAL WINDOW LIGHT, RADYR STUDIO",
    note: "Unhurried two-hour mornings paced entirely around feeds, cuddles, and quiet sleep. Soft neutral knits, warm daylight, zero rushed posing.",
  },
  {
    num: "02",
    title: "Welsh Countryside Weddings",
    location: "Cardiff & Vale of Glamorgan",
    price: "Half & Full Day",
    image: "/images/gabi-editorial.jpg",
    caption: "FIG. 02 — GOLDEN HOUR, SOUTH WALES",
    note: "Documentary storytelling for couples who want to be present with their people rather than staged for hours. Honest light, wind in the veil, real tears.",
  },
  {
    num: "03",
    title: "Family & Maternity Portraits",
    location: "Studio or Outdoor Meadows",
    price: "From £175",
    image: "/images/gabi-hero.jpg",
    caption: "FIG. 03 — HEIRLOOM FAMILY ARCHIVE",
    note: "Seasonal portraits that capture how this year actually felt — children running barefoot, quiet hands, and warm filmic tones printed to last.",
  },
];

const NOTES = [
  {
    quote:
      "She took all the time in the world for feeds and cuddles. Every single frame made us cry.",
    meta: "NEWBORN SESSION · CARDIFF",
  },
  {
    quote:
      "We hate being in front of a camera, yet Gabi had us laughing within five minutes.",
    meta: "WEDDING · SOUTH WALES",
  },
  {
    quote:
      "Soft natural tones, calm studio, and galleries we will hang on our walls forever.",
    meta: "ANNUAL FAMILY PORTRAITS · RADYR",
  },
];

export default function GabiEditorialMonograph() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    session: "Newborn & Studio",
    date: "",
    note: "",
  });

  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, { stiffness: 110, damping: 28 });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgScale = useTransform(heroScroll, [0, 1], [1.08, 1]);
  const heroImgY = useTransform(heroScroll, [0, 1], ["0%", "14%"]);
  const titleY = useTransform(heroScroll, [0, 1], ["0%", "24%"]);

  const galleryRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: galScroll } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });
  const stripX = useTransform(galScroll, [0, 1], ["4%", "-14%"]);

  const current = INDEX_ITEMS[activeIdx];

  return (
    <div className="relative min-h-screen bg-[#F5F0E8] text-[#191716] selection:bg-[#191716] selection:text-[#F5F0E8]">
      {/* Subtle Paper Grain Overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[70] opacity-[0.035] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Hairline Reading Progress */}
      <motion.div
        style={{ scaleX: progressX }}
        className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-[#191716]"
      />

      {/* Quiet Editorial Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#191716]/12 bg-[#F5F0E8]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 lg:px-12">
          <a
            href="#"
            className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#191716]"
          >
            Photography by Gabi
          </a>

          <nav className="hidden items-center gap-10 text-[11px] uppercase tracking-[0.22em] text-[#191716]/65 md:flex">
            <a href="#work" className="transition hover:text-[#191716]">
              Selected Work
            </a>
            <a href="#sessions" className="transition hover:text-[#191716]">
              Sessions
            </a>
            <a href="#words" className="transition hover:text-[#191716]">
              Notes
            </a>
            <a href="#enquire" className="transition hover:text-[#191716]">
              Enquire
            </a>
          </nav>

          <a
            href="https://instagram.com/photographybygabi_wales"
            target="_blank"
            rel="noreferrer"
            className="text-[11px] uppercase tracking-[0.22em] text-[#191716] underline decoration-[#191716]/30 underline-offset-4 transition hover:decoration-[#191716]"
          >
            @photographybygabi_wales
          </a>
        </div>
      </header>

      {/* Magazine Monograph Hero */}
      <section ref={heroRef} className="relative overflow-hidden pt-10 pb-20 lg:pt-16 lg:pb-28">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#191716]/15 pb-4 text-[10px] uppercase tracking-[0.26em] text-[#191716]/55">
            <span>CARDIFF, SOUTH WALES · 51.5221° N</span>
            <span>NEWBORN · FAMILY · INTIMATE WEDDINGS</span>
            <span>31 FIVE-STAR GOOGLE REVIEWS</span>
          </div>

          <div className="mt-10 grid items-end gap-8 lg:grid-cols-12">
            <motion.div style={{ y: titleY }} className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: EASE }}
                className="font-serif text-[clamp(3.4rem,8.4vw,7.8rem)] leading-[0.92] font-normal tracking-[-0.03em] text-[#191716]"
              >
                Quiet light,{" "}
                <span className="italic text-[#8C5A4B]">honest</span>{" "}
                portraits.
              </motion.h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
              className="lg:col-span-4 lg:pb-3"
            >
              <p className="text-sm leading-[1.75] text-[#191716]/75">
                A quiet natural-light studio on Penrhos in Radyr, Cardiff —
                photographing sleepy newborn mornings, growing families, and
                unscripted Welsh weddings with patience and warmth.
              </p>
              <div className="mt-6 flex items-center gap-8 text-[11px] uppercase tracking-[0.22em]">
                <a
                  href="#enquire"
                  className="border-b border-[#191716] pb-1 font-medium text-[#191716] transition hover:border-[#8C5A4B] hover:text-[#8C5A4B]"
                >
                  Check Availability
                </a>
                <a
                  href="tel:+447802482976"
                  className="text-[#191716]/60 transition hover:text-[#191716]"
                >
                  +44 7802 482976
                </a>
              </div>
            </motion.div>
          </div>

          {/* Edge-to-Edge Sharp Print Frame */}
          <div className="mt-12 overflow-hidden bg-[#E7DFD3]">
            <div className="relative aspect-[16/10] w-full overflow-hidden lg:aspect-[21/9]">
              <motion.img
                style={{ scale: heroImgScale, y: heroImgY }}
                src="/images/gabi-hero.jpg"
                alt="Sunlit Cardiff newborn and family studio portrait"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#191716]/50">
            <span>PLATE 01 — RADYR NATURAL LIGHT STUDIO</span>
            <span>CARDIFF CF15 8RJ</span>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Horizontal Editorial Print Strip */}
      <section
        id="work"
        ref={galleryRef}
        className="overflow-hidden border-y border-[#191716]/12 bg-[#EFE8DC] py-20 lg:py-28"
      >
        <div className="mx-auto mb-10 max-w-[1440px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C5A4B]">
            Selected Frames · South Wales
          </p>
        </div>

        <motion.div
          style={{ x: stripX }}
          className="flex items-end gap-8 px-6 lg:gap-12 lg:px-12"
        >
          {[
            {
              src: "/images/gabi-editorial.jpg",
              ratio: "w-[78vw] sm:w-[44vw] lg:w-[34vw] aspect-[4/5]",
              cap: "01 / VALE OF GLAMORGAN WEDDING",
            },
            {
              src: "/images/gabi-hero.jpg",
              ratio: "w-[82vw] sm:w-[54vw] lg:w-[44vw] aspect-[16/10]",
              cap: "02 / MORNING WINDOW LIGHT, RADYR",
            },
            {
              src: "/images/gabi-editorial.jpg",
              ratio: "w-[74vw] sm:w-[40vw] lg:w-[30vw] aspect-[3/4]",
              cap: "03 / GOLDEN HOUR PORTRAITURE",
            },
          ].map((item) => (
            <figure key={item.cap} className="shrink-0">
              <div className={`overflow-hidden bg-[#DFD6C7] ${item.ratio}`}>
                <img
                  src={item.src}
                  alt={item.cap}
                  className="h-full w-full object-cover transition duration-1000 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#191716]/55">
                {item.cap}
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </section>

      {/* Interactive Typographic Session Index (Hover / Click to Crossfade Print) */}
      <section id="sessions" className="py-24 lg:py-36">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C5A4B]">
                Session Index
              </p>
              <h2 className="font-serif mt-4 text-4xl font-normal tracking-[-0.02em] sm:text-5xl">
                Three ways we work together.
              </h2>

              <div className="mt-12 border-t border-[#191716]/15">
                {INDEX_ITEMS.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <button
                      key={item.num}
                      type="button"
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={() => setActiveIdx(idx)}
                      className="group block w-full border-b border-[#191716]/15 py-8 text-left transition"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-6">
                          <span className="font-serif text-sm italic text-[#8C5A4B]">
                            {item.num}
                          </span>
                          <span
                            className={`font-serif text-3xl transition sm:text-4xl ${
                              isActive
                                ? "translate-x-2 text-[#191716]"
                                : "text-[#191716]/45 group-hover:text-[#191716]"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <span className="hidden text-[11px] uppercase tracking-[0.2em] text-[#191716]/55 sm:block">
                          {item.price}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-4 max-w-xl pl-10 text-sm leading-[1.75] text-[#191716]/75">
                              {item.note}
                            </p>
                            <p className="mt-3 pl-10 text-[10px] uppercase tracking-[0.22em] text-[#8C5A4B]">
                              {item.location} · {item.price}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E7DFD3]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={current.num}
                      src={current.image}
                      alt={current.title}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#191716]/55">
                  {current.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Client Notes */}
      <section id="words" className="border-y border-[#191716]/12 bg-[#191716] py-24 text-[#F5F0E8] lg:py-32">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <div className="flex items-end justify-between border-b border-white/15 pb-6">
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#C89B8B]">
              Client Notes · 5.0 Across 31 Google Reviews
            </p>
            <span className="hidden font-serif text-sm italic text-white/50 sm:block">
              Cardiff &amp; South Wales
            </span>
          </div>

          <div className="mt-14 grid gap-12 md:grid-cols-3">
            {NOTES.map((n, i) => (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.75, delay: i * 0.1, ease: EASE }}
                className="flex flex-col justify-between border-l border-white/15 pl-6"
              >
                <p className="font-serif text-2xl leading-[1.35] italic text-[#F5F0E8]/90">
                  &ldquo;{n.quote}&rdquo;
                </p>
                <footer className="mt-8 text-[10px] uppercase tracking-[0.24em] text-[#C89B8B]">
                  {n.meta}
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Printed Stationery Enquiry Letter */}
      <section id="enquire" className="py-24 lg:py-36">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[#8C5A4B]">
                Enquiries
              </p>
              <h2 className="font-serif mt-4 text-4xl font-normal sm:text-5xl">
                Write a quick note to Gabi.
              </h2>
              <div className="mt-8 space-y-2 text-xs uppercase tracking-[0.18em] text-[#191716]/65">
                <p>1 Penrhos, Radyr, Cardiff CF15 8RJ</p>
                <p>
                  <a href="tel:+447802482976" className="underline underline-offset-4">
                    +44 7802 482976
                  </a>
                </p>
                <p>
                  <a
                    href="https://instagram.com/photographybygabi_wales"
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-4"
                  >
                    @photographybygabi_wales
                  </a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="border-t border-[#191716] pt-8">
                  <h3 className="font-serif text-3xl italic">
                    Thank you, {form.name}.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#191716]/75">
                    Your note has been received. Gabi will reply shortly on{" "}
                    {form.phone} with studio dates and pricing.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="space-y-8"
                >
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.24em] text-[#191716]/55">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="mt-2 w-full border-b border-[#191716]/30 bg-transparent pb-3 text-base outline-none transition focus:border-[#191716]"
                    />
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-[#191716]/55">
                        Phone Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="mt-2 w-full border-b border-[#191716]/30 bg-transparent pb-3 text-base outline-none transition focus:border-[#191716]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.24em] text-[#191716]/55">
                        Preferred Date / Due Month
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Late May"
                        value={form.date}
                        onChange={(e) =>
                          setForm({ ...form, date: e.target.value })
                        }
                        className="mt-2 w-full border-b border-[#191716]/30 bg-transparent pb-3 text-base outline-none transition focus:border-[#191716]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.24em] text-[#191716]/55">
                      Session Type
                    </label>
                    <select
                      value={form.session}
                      onChange={(e) =>
                        setForm({ ...form, session: e.target.value })
                      }
                      className="mt-2 w-full border-b border-[#191716]/30 bg-transparent pb-3 text-base outline-none transition focus:border-[#191716]"
                    >
                      <option>Newborn &amp; Studio Mornings</option>
                      <option>Welsh Countryside Wedding</option>
                      <option>Family &amp; Maternity</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="border border-[#191716] bg-[#191716] px-10 py-4 text-[11px] uppercase tracking-[0.24em] text-[#F5F0E8] transition hover:bg-transparent hover:text-[#191716]"
                  >
                    Send Note
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#191716]/12 py-8 text-[10px] uppercase tracking-[0.24em] text-[#191716]/50">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 sm:flex-row lg:px-12">
          <span>© {new Date().getFullYear()} PHOTOGRAPHY BY GABI · CARDIFF</span>
          <span>ALL RIGHTS RESERVED</span>
        </div>
      </footer>
    </div>
  );
}
