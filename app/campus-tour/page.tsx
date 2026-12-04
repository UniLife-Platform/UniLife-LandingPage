"use client";

import React from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  MapPin,
  Megaphone,
  Handshake,
  Smartphone,
  Mail,
  Globe,
  Flag,
  Route,
} from "lucide-react";
import {
  SplitHeading,
  ShinyText,
  CountUp,
  TiltCard,
  Magnetic,
  Marquee,
} from "./animations";

type Campus = {
  n: number | string;
  name: string;
  category: "Federal" | "State" | "Private";
  hub: string;
  cluster?: string;
};

const FOUNDING: Campus = {
  n: "★",
  name: "Olabisi Onabanjo University (OOU)",
  category: "State",
  hub: "Ago-Iwoye, Ogun State — home campus; outside the Lagos tour",
};

const PHASE_1: Campus[] = [
  { n: 1, name: "University of Lagos (UNILAG)", category: "Federal", hub: "Akoka, Yaba", cluster: "Yaba" },
  { n: 2, name: "Trinity University", category: "Private", hub: "Sabo-Yaba (adjacent to UNILAG)", cluster: "Yaba" },
  { n: 3, name: "Lagos State University (LASU)", category: "State", hub: "Ojo", cluster: "Western" },
  { n: 4, name: "Lagos State University of Education (LASUED)", category: "State", hub: "Oto/Ijanikin", cluster: "Western" },
  { n: 5, name: "Eko University of Medical and Health Sciences (EkoUNIMED)", category: "Private", hub: "Ijanikin", cluster: "Western" },
  { n: 6, name: "Anchor University", category: "Private", hub: "Ayobo, Ipaja", cluster: "Western" },
];

const PHASE_2: Campus[] = [
  { n: 7, name: "Lagos State University of Science and Technology (LASUSTECH)", category: "State", hub: "Ikorodu", cluster: "Ikorodu" },
  { n: 8, name: "Caleb University", category: "Private", hub: "Imota, Ikorodu", cluster: "Ikorodu" },
  { n: 9, name: "Pan-Atlantic University (PAU)", category: "Private", hub: "Ibeju-Lekki", cluster: "Lekki-Epe" },
  { n: 10, name: "James Hope University", category: "Private", hub: "Lekki", cluster: "Lekki-Epe" },
  { n: 11, name: "Augustine University", category: "Private", hub: "Ilara-Epe", cluster: "Lekki-Epe" },
  { n: 12, name: "National Open University of Nigeria (NOUN)", category: "Federal", hub: "Victoria Island study centres", cluster: "Island/Apapa" },
  { n: 13, name: "Nigerian University of Technology and Management (NUTM)", category: "Private", hub: "Apapa", cluster: "Island/Apapa" },
];

const STEPS = [
  {
    icon: Handshake,
    step: "01",
    title: "Leadership Alignment",
    body: "Coordinate directly with Faculty, Departmental, and Student Union Government (SUG) representatives for seamless on-campus clearance and peer endorsement.",
  },
  {
    icon: Megaphone,
    step: "02",
    title: "High-Visibility Presence",
    body: "Roll-up banners and printed flyers at high-traffic corridors, lecture theatres, and hostels.",
  },
  {
    icon: Smartphone,
    step: "03",
    title: "Live Onboarding & Campus Reps",
    body: "Assist students with instant platform registration while appointing campus ambassadors to sustain post-tour momentum.",
  },
];

const LOGO_CAMPUSES = [
  { name: "OOU", logo: "/campuses/oou.png" },
  { name: "UNILAG", logo: "/campuses/unilag.png" },
  { name: "LASU", logo: "/campuses/lasu.png" },
  { name: "Trinity", logo: "/campuses/trinity.png" },
  { name: "LASUED", logo: null },
  { name: "EkoUNIMED", logo: "/campuses/ekounimed.png" },
  { name: "Anchor", logo: "/campuses/anchor.png" },
  { name: "LASUSTECH", logo: "/campuses/lasustech.png" },
  { name: "Caleb", logo: "/campuses/caleb.png" },
  { name: "Pan-Atlantic", logo: null },
  { name: "James Hope", logo: "/campuses/jameshope.png" },
  { name: "Augustine", logo: "/campuses/augustine.png" },
  { name: "NOUN", logo: null },
  { name: "NUTM", logo: "/campuses/nutm.png" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

function CategoryBadge({ category }: { category: Campus["category"] }) {
  const tones: Record<Campus["category"], string> = {
    Federal: "bg-[#4f7fff]/12 text-[#4f7fff] border-[#4f7fff]/30",
    State: "bg-[#FFD23F]/15 text-[#a8820a] dark:text-[#FFD23F] border-[#FFD23F]/35",
    Private: "bg-[#ff3d81]/10 text-[#ff3d81] border-[#ff3d81]/30",
  };
  return (
    <span
      className={`inline-flex items-center font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${tones[category]}`}
    >
      {category}
    </span>
  );
}

function CampusChip({ name, logo }: { name: string; logo: string | null }) {
  const [failed, setFailed] = React.useState(false);
  const showLogo = logo && !failed;
  return (
    <span className="inline-flex items-center gap-2.5 pl-2 pr-5 py-2 rounded-full bg-white dark:bg-[#1a1b22] border border-black/10 dark:border-white/10 shadow-[0_4px_14px_rgba(20,21,26,0.06)] hover:border-[#FFD23F] hover:-translate-y-0.5 transition-all shrink-0">
      <span
        aria-hidden="true"
        className="relative w-9 h-9 rounded-full bg-[#F6F2E7] dark:bg-white/10 border border-black/10 dark:border-white/10 flex items-center justify-center overflow-hidden"
      >
        <span className="font-display text-[11px] uppercase text-[#46473f] dark:text-[#F6F2E7]">
          {name.slice(0, 3)}
        </span>
        {showLogo && (
          <img
            src={logo}
            alt={`${name} logo`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover bg-white rounded-full"
            onError={() => setFailed(true)}
          />
        )}
      </span>
      <span className="font-bold text-sm text-[#14151A] dark:text-[#F6F2E7] whitespace-nowrap">
        {name}
      </span>
    </span>
  );
}

function CampusTable({
  campuses,
  dimmed = false,
}: {
  campuses: Campus[];
  dimmed?: boolean;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1a1b22]">
      <table className="w-full text-left min-w-[560px]">
        <thead>
          <tr className="border-b border-black/10 dark:border-white/10 bg-[#F6F2E7]/60 dark:bg-white/[0.03]">
            <th scope="col" className="font-mono text-[11px] uppercase tracking-wider text-[#8a8a7f] px-4 sm:px-5 py-3.5 w-12">
              #
            </th>
            <th scope="col" className="font-mono text-[11px] uppercase tracking-wider text-[#8a8a7f] px-4 sm:px-5 py-3.5">
              Institution
            </th>
            <th scope="col" className="font-mono text-[11px] uppercase tracking-wider text-[#8a8a7f] px-4 sm:px-5 py-3.5 w-28">
              Category
            </th>
            <th scope="col" className="font-mono text-[11px] uppercase tracking-wider text-[#8a8a7f] px-4 sm:px-5 py-3.5">
              Location / Campus Hub
            </th>
          </tr>
        </thead>
        <tbody className={dimmed ? "opacity-70" : ""}>
          {campuses.map((c) => (
            <tr
              key={c.n}
              className="border-b border-black/5 dark:border-white/5 last:border-0 hover:bg-[#FFD23F]/5 dark:hover:bg-white/[0.03] transition-colors"
            >
              <td className="px-4 sm:px-5 py-4 font-mono text-sm text-[#8a8a7f]">{c.n}</td>
              <td className="px-4 sm:px-5 py-4 text-sm font-semibold text-[#14151A] dark:text-[#F6F2E7]">
                {c.name}
                {c.cluster && (
                  <span className="block font-mono text-[10px] font-normal uppercase tracking-wider text-[#8a8a7f] mt-1">
                    {c.cluster} cluster
                  </span>
                )}
              </td>
              <td className="px-4 sm:px-5 py-4">
                <CategoryBadge category={c.category} />
              </td>
              <td className="px-4 sm:px-5 py-4 text-sm text-[#46473f] dark:text-[rgba(246,242,231,0.7)]">
                {c.hub}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function CampusTourPage() {
  return (
    <div className="bg-[#F6F2E7] dark:bg-[#14151A] text-[#14151A] dark:text-[#F6F2E7] min-h-screen overflow-x-clip font-body antialiased selection:bg-[#FFD23F] selection:text-[#14151A] transition-colors duration-200">
      <Nav active="/campus-tour" />

      <main className="relative z-10 pt-28 sm:pt-32 pb-24 md:pb-32 px-6 md:px-16 max-w-[1160px] mx-auto">
        {/* Ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-gradient-to-b from-[#FFD23F]/15 via-[#ff3d81]/8 to-transparent rounded-full blur-[120px] -z-10"
        />

        {/* 1. HERO */}
        <section className="text-center max-w-[900px] mx-auto mb-16 md:mb-24">
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="flex flex-col items-center"
          >
            <motion.span
              variants={fadeUp}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#14151A] dark:text-[#F6F2E7] bg-[#FFD23F] border-2 border-[#14151A] dark:border-[#F6F2E7] px-4 py-2 rounded-full shadow-[3px_3px_0_#ff3d81] mb-6"
            >
              <Route className="w-3.5 h-3.5" aria-hidden="true" />
              Lagos State · Direct-to-Student
            </motion.span>

            <h1 className="font-display text-[clamp(2.4rem,6.5vw,4.75rem)] uppercase leading-[0.98] tracking-tight text-[#14151A] dark:text-[#F6F2E7] mb-5">
              <SplitHeading text="UniLife Campus" delay={0.15} />
              <br className="hidden sm:block" />{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD23F] via-[#ff3d81] to-[#4f7fff]">
                <SplitHeading text="Activation Tour" delay={0.45} />
              </span>
            </h1>

            <motion.p
              variants={fadeUp}
              className="text-[#46473f] dark:text-[rgba(246,242,231,0.7)] text-base sm:text-lg md:text-xl leading-relaxed max-w-[720px] mx-auto mb-3"
            >
              Study · Connect · Thrive · Direct-to-student campus engagement
              across Lagos State.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="font-mono text-sm sm:text-base font-bold uppercase tracking-[0.18em] text-[#ff3d81] mb-8"
            >
              <ShinyText>Your Campus. Connected.</ShinyText>
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
              <Magnetic strength={0.3}>
                <Link
                  href="/download"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider bg-[#FFD23F] text-[#14151A] border-2 border-[#14151A] dark:border-[#F6F2E7] shadow-[4px_4px_0_#ff3d81] hover:scale-[1.02] hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#ff3d81] active:translate-y-0 active:shadow-[2px_2px_0_#ff3d81] transition-all cursor-pointer"
                >
                  <span>Get the App</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" aria-hidden="true" />
                </Link>
              </Magnetic>
              <Magnetic strength={0.25}>
                <a
                  href="#itinerary"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-sm uppercase tracking-wider bg-transparent text-[#14151A] dark:text-[#F6F2E7] border-2 border-[#14151A] dark:border-[#F6F2E7] hover:bg-[#14151A] hover:text-[#F6F2E7] dark:hover:bg-[#F6F2E7] dark:hover:text-[#14151A] transition-colors cursor-pointer"
                >
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  View Itinerary
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>
        </section>

        {/* Kinetic marquee band */}
        <div className="-mx-6 md:-mx-16 mb-16 md:mb-24 border-y-2 border-[#14151A] dark:border-[#F6F2E7]/20 bg-[#FFD23F] dark:bg-[#1c1d25] py-3 overflow-hidden">
          <Marquee
            items={[
              "Study",
              "Connect",
              "Thrive",
              "Your Campus. Connected.",
              "Lagos Activation Tour",
              "14 Campuses",
              "Direct-to-Student",
            ]}
            speed={32}
            className="text-[#14151A] dark:text-[#F6F2E7]"
          />
        </div>

        {/* Campus logo horizontal slide */}
        <div className="mb-16 md:mb-24">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#8a8a7f] text-center mb-5">
            14 campuses on the route
          </p>
          <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <motion.div
              className="flex w-max gap-4"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            >
              {[...LOGO_CAMPUSES, ...LOGO_CAMPUSES].map((c, i) => (
                <CampusChip key={`${c.name}-${i}`} name={c.name} logo={c.logo} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* 2. ABOUT THE TOUR */}
        <section id="about" className="mb-16 md:mb-24 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] p-8 sm:p-10 md:p-12 bg-white dark:bg-gradient-to-b dark:from-[#1c1d25] dark:to-[#15161D] border border-black/10 dark:border-[rgba(246,242,231,0.12)] shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-11 h-11 rounded-xl bg-[#FFD23F]/15 border border-[#FFD23F]/30 text-[#FFD23F] flex items-center justify-center">
                <Flag className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="font-display text-2xl sm:text-3xl uppercase leading-tight text-[#14151A] dark:text-[#F6F2E7]">
                About the Tour
              </h2>
            </div>
            <div className="space-y-4 text-[#46473f] dark:text-[rgba(246,242,231,0.7)] text-[0.98rem] md:text-base leading-relaxed max-w-[820px]">
              <p>
                UniLife (unilife.com.ng) is a student-focused digital platform
                built around three core pillars: <strong className="text-[#14151A] dark:text-[#F6F2E7]">Study</strong>,{" "}
                <strong className="text-[#14151A] dark:text-[#F6F2E7]">Connect</strong>, and{" "}
                <strong className="text-[#14151A] dark:text-[#F6F2E7]">Thrive</strong>. To drive grassroots
                adoption and build trusted campus communities, UniLife is running
                an intensive, multi-university awareness and onboarding tour
                across Lagos State.
              </p>
              <p>
                Rather than relying solely on passive online ads, the UniLife
                Campus Tour puts branded ambassadors directly inside faculties,
                departments, and student union hubs — engaging students
                face-to-face through flyer distributions, live onboarding demos,
                and departmental representative partnerships.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-black/10 dark:border-white/5 flex flex-wrap gap-6">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8a8a7f] mb-1">
                  National Team
                </span>
                <span className="font-display text-2xl uppercase text-[#14151A] dark:text-[#F6F2E7]">
                  <CountUp to={14} /> Members
                </span>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#8a8a7f] mb-1">
                  Campuses
                </span>
                <span className="font-display text-2xl uppercase text-[#14151A] dark:text-[#F6F2E7]">
                  <CountUp to={14} /> Total
                </span>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. CAMPUS ITINERARY */}
        <section id="itinerary" className="mb-16 md:mb-24 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#ff3d81]">
                  Phased Rollout
                </span>
                <h2 className="font-display text-3xl sm:text-4xl uppercase leading-tight text-[#14151A] dark:text-[#F6F2E7] mt-2">
                  Campus Itinerary
                </h2>
              </div>
              <p className="text-sm text-[#46473f] dark:text-[rgba(246,242,231,0.7)] max-w-[380px]">
                Two phases grouped by location to keep transport short — Mainland
                &amp; Western corridor first, then Ikorodu, Lekki-Epe and the
                Island/Apapa axis.
              </p>
            </div>

            {/* Founding campus */}
            <div className="mb-8">
              <h3 className="font-body font-bold text-sm sm:text-base uppercase tracking-wide text-[#46473f] dark:text-[rgba(246,242,231,0.75)] mb-3">
                Founding Campus — Where UniLife Started
              </h3>
              <div className="rounded-2xl border-2 border-[#FFD23F] bg-[#FFD23F]/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="shrink-0 w-10 h-10 rounded-full bg-[#FFD23F] text-[#14151A] font-display text-lg flex items-center justify-center"
                  >
                    ★
                  </span>
                  <div>
                    <p className="font-bold text-[#14151A] dark:text-[#F6F2E7]">
                      {FOUNDING.name}
                    </p>
                    <p className="text-sm text-[#46473f] dark:text-[rgba(246,242,231,0.7)] mt-0.5">
                      {FOUNDING.hub}
                    </p>
                  </div>
                </div>
                <CategoryBadge category={FOUNDING.category} />
              </div>
            </div>

            {/* Phase 1 */}
            <div className="mb-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h3 className="font-body font-bold text-sm sm:text-base uppercase tracking-wide text-[#46473f] dark:text-[rgba(246,242,231,0.75)]">
                  Phase 1 — Mainland &amp; Western Corridor (6 Campuses)
                </h3>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#4f7fff]/12 text-[#4f7fff] border border-[#4f7fff]/30">
                  Starting with UNILAG / Yaba
                </span>
              </div>
              <CampusTable campuses={PHASE_1} />
            </div>

            {/* Phase 2 */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <h3 className="font-body font-bold text-sm sm:text-base uppercase tracking-wide text-[#46473f] dark:text-[rgba(246,242,231,0.75)]">
                  Phase 2 — Expansion (7 Campuses)
                </h3>
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#ff3d81]/10 text-[#ff3d81] border border-[#ff3d81]/30">
                  Coming Soon
                </span>
              </div>
              <p className="text-sm mb-3 font-body font-semibold uppercase tracking-wide text-[#8a8a7f]">
                Clusters: Ikorodu · Lekki-Epe · Island/Apapa
              </p>
              <CampusTable campuses={PHASE_2} dimmed />
            </div>
          </motion.div>
        </section>

        {/* 4. HOW A CAMPUS VISIT WORKS */}
        <section id="how-it-works" className="mb-16 md:mb-24 scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#4f7fff]">
              Permission-Led Mini-Campaign
            </span>
            <h2 className="font-display text-3xl sm:text-4xl uppercase leading-tight text-[#14151A] dark:text-[#F6F2E7] mt-2 mb-8">
              How a Campus Visit Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {STEPS.map((s) => {
                const Icon = s.icon;
                return (
                  <motion.div
                    key={s.step}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: Number(s.step) * 0.08 }}
                    className="h-full"
                  >
                    <TiltCard
                      max={7}
                      className="h-full rounded-[28px] p-7 sm:p-8 bg-white dark:bg-gradient-to-b dark:from-[#1c1d25] dark:to-[#15161D] border border-black/10 dark:border-[rgba(246,242,231,0.12)] shadow-[0_10px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_20px_40px_rgba(0,0,0,0.45)] flex flex-col gap-4 hover:border-[#FFD23F]/50 transition-colors will-change-transform"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          aria-hidden="true"
                          className="w-12 h-12 rounded-2xl bg-[#FFD23F]/15 border border-[#FFD23F]/30 text-[#FFD23F] flex items-center justify-center"
                        >
                          <Icon className="w-6 h-6" />
                        </span>
                        <span className="font-display text-3xl text-[#14151A]/15 dark:text-[#F6F2E7]/15 leading-none">
                          {s.step}
                        </span>
                      </div>
                      <h3 className="font-display text-xl uppercase leading-snug text-[#14151A] dark:text-[#F6F2E7]">
                        {s.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#46473f] dark:text-[rgba(246,242,231,0.7)]">
                        {s.body}
                      </p>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </section>

        {/* 5. CONTACT */}
        <section id="contact" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="rounded-[32px] p-8 sm:p-10 md:p-12 bg-[#14151A] dark:bg-[#1c1d25] text-[#F6F2E7] border border-black/10 dark:border-white/10 text-center"
          >
            <h2 className="font-display text-3xl sm:text-4xl uppercase leading-tight mb-3">
              Get in Touch
            </h2>
            <p className="text-[rgba(246,242,231,0.7)] text-sm sm:text-base max-w-[520px] mx-auto mb-8">
              Want UniLife on your campus, or interested in partnering with the
              activation tour? Reach the team directly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <Magnetic strength={0.3}>
                <a
                  href="mailto:hello@unilife.com.ng"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-sm bg-[#FFD23F] text-[#14151A] border-2 border-[#FFD23F] shadow-[4px_4px_0_#ff3d81] hover:scale-[1.03] hover:shadow-[6px_6px_0_#ff3d81] active:scale-100 active:shadow-[2px_2px_0_#ff3d81] transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  hello@unilife.com.ng
                </a>
              </Magnetic>
              <a
                href="https://app.unilife.com.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-bold text-sm text-[#F6F2E7] border-2 border-[rgba(246,242,231,0.3)] hover:border-[#4f7fff] hover:text-[#4f7fff] transition-colors cursor-pointer"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                app.unilife.com.ng
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
