// // // import { motion, AnimatePresence, useInView } from "framer-motion";
// // // import { useRef, useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import {
// // //   MapPin,
// // //   Home,
// // //   Clock,
// // //   Globe,
// // //   Megaphone,
// // //   Search,
// // //   ChevronDown,
// // //   ArrowUpRight,
// // //   CircleDot,
// // //   Phone,
// // // } from "lucide-react";

// // // // ─── Data ────────────────────────────────────────────────────────────────────

// // // const STATS = [
// // //   { value: "7+", label: "Years operating" },
// // //   { value: "20K+", label: "Candidates placed" },
// // //   { value: "28+", label: "Source countries" },
// // //   { value: "98%", label: "Client retention" },
// // // ];

// // // // Terminal A — services that move people within Kuwait
// // // // Terminal B — services that bring people into Kuwait from abroad
// // // const ROUTES = [
// // //   {
// // //     terminal: "A",
// // //     code: "SH-01",
// // //     icon: MapPin,
// // //     title: "Local Recruitment",
// // //     coverage: "Within Kuwait",
// // //     tagline: "Talent already in-market, ready to start",
// // //     description:
// // //       "Placements drawn from Kuwait's local labour market for roles that need someone in the seat fast. We keep a pre-screened pool on standby rather than starting each search cold.",
// // //     features: ["Pre-screened local candidate pool", "Shortlist within 72 hours", "Immediate onboarding"],
// // //   },
// // //   {
// // //     terminal: "A",
// // //     code: "SH-02",
// // //     icon: Home,
// // //     title: "Domestic Recruitment",
// // //     coverage: "Home & facility staff",
// // //     tagline: "Household and facility roles, vetted first",
// // //     description:
// // //       "Housemaids, nannies, drivers, cooks and caregivers, each background-checked and reference-verified before they're introduced to a household or facility.",
// // //     features: ["Housemaids, nannies & babysitters", "Drivers, cooks & chefs", "Elderly caregivers & gardeners"],
// // //   },
// // //   {
// // //     terminal: "A",
// // //     code: "SH-03",
// // //     icon: Clock,
// // //     title: "Temporary Staffing",
// // //     coverage: "Seasonal & project-based",
// // //     tagline: "Short-term coverage without the admin",
// // //     description:
// // //       "Workers for seasonal peaks, project surges, or sudden gaps, contracted and paid through us so your team doesn't inherit the HR overhead of a short posting.",
// // //     features: ["Payroll & HR handled end-to-end", "Seasonal surge coverage", "Compliant short-term contracts"],
// // //   },
// // //   {
// // //     terminal: "B",
// // //     code: "SH-04",
// // //     icon: Globe,
// // //     title: "Overseas Recruitment",
// // //     coverage: "28+ countries",
// // //     tagline: "Sourced abroad, documented before departure",
// // //     description:
// // //       "Access to talent pools across Asia, Africa, Europe and the Middle East, with medical fitness, PDOS and visa paperwork handled before anyone boards a flight.",
// // //     features: ["28+ approved source countries", "Visa & PDOS assistance", "Medical & documentation handling"],
// // //   },
// // //   {
// // //     terminal: "B",
// // //     code: "SH-05",
// // //     icon: Megaphone,
// // //     title: "Mass Recruitment Campaigns",
// // //     coverage: "500–5,000+ per campaign",
// // //     tagline: "On-site interviews, trade tests, same-day offers",
// // //     newRoute: true,
// // //     description:
// // //       "We run the interviews where the candidates are: face-to-face rounds, trade tests and exams conducted on-site, with offers made the same day and deployment in 25–30 days.",
// // //     features: ["On-site interviews & trade tests", "500–5,000+ candidates per campaign", "25–30 day deployment"],
// // //   },
// // //   {
// // //     terminal: "B",
// // //     code: "SH-06",
// // //     icon: Search,
// // //     title: "Executive Search",
// // //     coverage: "Confidential",
// // //     tagline: "Senior hires, sourced without a job posting",
// // //     description:
// // //       "Confidential headhunting for senior and C-suite roles, reaching passive candidates through direct outreach and network mapping rather than an open listing.",
// // //     features: ["Passive candidate outreach", "Psychometric assessment", "Full confidentiality"],
// // //   },
// // // ];

// // // const OFFICE = {
// // //   addressLines: ["Hawalli, Block 11, Koutiba Street,", "Building 21, Beside Grand Hyper Market,", "Office No. 8, Kuwait"],
// // //   phone: "+965 50987778",
// // // };

// // // const TERMINALS = {
// // //   A: { label: "Terminal A", name: "Based in Kuwait", caption: "Roles filled within the country", color: "#12233F" },
// // //   B: { label: "Terminal B", name: "Beyond Kuwait", caption: "Roles sourced from 28+ countries", color: "#8A6A18" },
// // // };

// // // // ─── Row ─────────────────────────────────────────────────────────────────────

// // // function RouteRow({ route, isOpen, onToggle }) {
// // //   const Icon = route.icon;
// // //   const t = TERMINALS[route.terminal];

// // //   return (
// // //     <div className="border-b" style={{ borderColor: "#D7DCE5" }}>
// // //       <button
// // //         onClick={onToggle}
// // //         className="w-full text-left grid grid-cols-[auto_auto_1fr_auto_auto] sm:grid-cols-[72px_40px_1fr_180px_28px] items-center gap-4 sm:gap-6 py-5 group"
// // //       >
// // //         <span className="font-['JetBrains_Mono'] text-[13px] tracking-tight" style={{ color: t.color }}>
// // //           {route.code}
// // //         </span>

// // //         <span
// // //           className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
// // //           style={{ background: `${t.color}12` }}
// // //         >
// // //           <Icon size={16} style={{ color: t.color }} />
// // //         </span>

// // //         <span className="min-w-0">
// // //           <span className="flex items-center gap-2 flex-wrap">
// // //             <span className="font-['Fraunces'] text-[19px] sm:text-[21px] font-semibold text-[#0B1220] leading-snug">
// // //               {route.title}
// // //             </span>
// // //             {route.newRoute && (
// // //               <span
// // //                 className="font-['JetBrains_Mono'] text-[10px] tracking-wide px-1.5 py-[2px] rounded-sm flex-shrink-0"
// // //                 style={{ background: "#8A6A181A", color: "#8A6A18" }}
// // //               >
// // //                 NEW ROUTE
// // //               </span>
// // //             )}
// // //           </span>
// // //           <span className="hidden sm:block text-[13px] text-[#5B6472] mt-0.5">{route.tagline}</span>
// // //         </span>

// // //         <span className="hidden sm:block text-[13px] text-[#5B6472] text-right font-['JetBrains_Mono']">
// // //           {route.coverage}
// // //         </span>

// // //         <motion.span
// // //           animate={{ rotate: isOpen ? 180 : 0 }}
// // //           transition={{ duration: 0.25 }}
// // //           className="text-[#5B6472] justify-self-end"
// // //         >
// // //           <ChevronDown size={18} />
// // //         </motion.span>
// // //       </button>

// // //       <AnimatePresence initial={false}>
// // //         {isOpen && (
// // //           <motion.div
// // //             initial={{ height: 0, opacity: 0 }}
// // //             animate={{ height: "auto", opacity: 1 }}
// // //             exit={{ height: 0, opacity: 0 }}
// // //             transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
// // //             className="overflow-hidden"
// // //           >
// // //             <div className="pb-6 pl-0 sm:pl-[136px] pr-8 grid sm:grid-cols-[1fr_auto] gap-6">
// // //               <p className="text-[14px] leading-relaxed text-[#5B6472] max-w-xl sm:hidden">{route.tagline}</p>
// // //               <p className="text-[14px] leading-relaxed text-[#3a4150] max-w-xl">{route.description}</p>
// // //               <ul className="flex flex-col gap-2 flex-shrink-0">
// // //                 {route.features.map((f) => (
// // //                   <li key={f} className="flex items-center gap-2 text-[13px] text-[#3a4150]">
// // //                     <CircleDot size={10} style={{ color: t.color, flexShrink: 0 }} />
// // //                     {f}
// // //                   </li>
// // //                 ))}
// // //               </ul>
// // //             </div>
// // //           </motion.div>
// // //         )}
// // //       </AnimatePresence>
// // //     </div>
// // //   );
// // // }

// // // // ─── Terminal group ──────────────────────────────────────────────────────────

// // // function TerminalGroup({ terminalKey, openCode, setOpenCode }) {
// // //   const t = TERMINALS[terminalKey];
// // //   const rows = ROUTES.filter((r) => r.terminal === terminalKey);

// // //   return (
// // //     <div className="mb-14 last:mb-0">
// // //       <div
// // //         className="flex items-baseline justify-between gap-4 pb-3 mb-1 border-b-2"
// // //         style={{ borderColor: t.color }}
// // //       >
// // //         <div className="flex items-baseline gap-3">
// // //           <span
// // //             className="font-['JetBrains_Mono'] text-[11px] tracking-widest px-2 py-1 rounded-sm text-white"
// // //             style={{ background: t.color }}
// // //           >
// // //             {t.label}
// // //           </span>
// // //           <h3 className="font-['Fraunces'] text-[20px] sm:text-[23px] font-semibold text-[#0B1220]">{t.name}</h3>
// // //         </div>
// // //         <span className="hidden sm:block text-[12px] text-[#5B6472] font-['JetBrains_Mono']">{t.caption}</span>
// // //       </div>

// // //       <div>
// // //         {rows.map((route) => (
// // //           <RouteRow
// // //             key={route.code}
// // //             route={route}
// // //             isOpen={openCode === route.code}
// // //             onToggle={() => setOpenCode(openCode === route.code ? null : route.code)}
// // //           />
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // ─── Main Section ────────────────────────────────────────────────────────────

// // // export default function ServicesSection() {
// // //   const sectionRef = useRef(null);
// // //   const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
// // //   const navigate = useNavigate();
// // //   const [openCode, setOpenCode] = useState("SH-01");

// // //   return (
// // //     <section ref={sectionRef} className="relative bg-[#EFF1F5] overflow-hidden">
// // //       <style>{`
// // //         @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&display=swap');
// // //       `}</style>

// // //       {/* ── Hero / manifest header (navy band) ─────────────────────────── */}
// // //       <div className="relative bg-[#12233F] pt-20 sm:pt-28 pb-16 sm:pb-20 overflow-hidden">
// // //         <div
// // //           className="absolute inset-0 opacity-[0.05] pointer-events-none"
// // //           style={{
// // //             backgroundImage:
// // //               "repeating-linear-gradient(90deg, white 0, white 1px, transparent 1px, transparent 96px)",
// // //           }}
// // //         />
// // //         {/* Gold corner ribbon — matches the letterhead's top-right accent */}
// // //         <div
// // //           className="absolute -top-6 -right-6 w-40 h-40 pointer-events-none"
// // //           style={{
// // //             background: "linear-gradient(135deg, transparent 48%, #C9A227 50%, #8A6A18 100%)",
// // //             clipPath: "polygon(30% 0, 100% 0, 100% 70%)",
// // //           }}
// // //         />
// // //         <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
// // //           <motion.p
// // //             initial={{ opacity: 0, y: 8 }}
// // //             animate={isInView ? { opacity: 1, y: 0 } : {}}
// // //             transition={{ duration: 0.5 }}
// // //             className="font-['JetBrains_Mono'] text-[12px] tracking-widest text-[#C9A227] mb-6"
// // //           >
// // //             MANIFEST NO. SH/2026 — ISSUED FROM KUWAIT HQ
// // //           </motion.p>

// // //           <motion.h2
// // //             initial={{ opacity: 0, y: 20 }}
// // //             animate={isInView ? { opacity: 1, y: 0 } : {}}
// // //             transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// // //             className="font-['Fraunces'] font-semibold text-white leading-[1.08] mb-5 max-w-2xl"
// // //             style={{ fontSize: "clamp(32px, 4.2vw, 54px)" }}
// // //           >
// // //             Two terminals. One workforce plan.
// // //           </motion.h2>

// // //           <motion.p
// // //             initial={{ opacity: 0, y: 16 }}
// // //             animate={isInView ? { opacity: 1, y: 0 } : {}}
// // //             transition={{ delay: 0.15, duration: 0.55 }}
// // //             className="text-[15px] sm:text-[16px] text-white/70 leading-relaxed max-w-lg font-light mb-12"
// // //           >
// // //             Some roles are filled from Kuwait's own market. Others are sourced
// // //             from 28 countries and flown in. Every route below runs through
// // //             the same team, from first interview to first day.
// // //           </motion.p>

// // //           <motion.div
// // //             initial={{ opacity: 0, y: 16 }}
// // //             animate={isInView ? { opacity: 1, y: 0 } : {}}
// // //             transition={{ delay: 0.22, duration: 0.55 }}
// // //             className="flex flex-wrap gap-x-10 gap-y-6"
// // //           >
// // //             {STATS.map((s, i) => (
// // //               <div key={s.label} className="flex items-baseline gap-2">
// // //                 <span className="font-['Fraunces'] font-semibold text-white text-[28px] sm:text-[32px] leading-none">
// // //                   {s.value}
// // //                 </span>
// // //                 <span className="text-[12px] text-white/55 font-['JetBrains_Mono'] uppercase tracking-wide">
// // //                   {s.label}
// // //                 </span>
// // //                 {i < STATS.length - 1 && <span className="hidden sm:inline text-white/20 ml-8">/</span>}
// // //               </div>
// // //             ))}
// // //           </motion.div>
// // //         </div>
// // //       </div>

// // //       {/* ── Route manifest ──────────────────────────────────────────────── */}
// // //       <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-10 py-14 sm:py-20">
// // //         <TerminalGroup terminalKey="A" openCode={openCode} setOpenCode={setOpenCode} />
// // //         <TerminalGroup terminalKey="B" openCode={openCode} setOpenCode={setOpenCode} />

// // //         {/* ── Boarding-pass CTA ────────────────────────────────────────── */}
// // //         <motion.div
// // //           initial={{ opacity: 0, y: 24 }}
// // //           whileInView={{ opacity: 1, y: 0 }}
// // //           viewport={{ once: true, margin: "-60px" }}
// // //           transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// // //           className="mt-6 rounded-lg overflow-hidden border"
// // //           style={{ borderColor: "#D7DCE5", background: "#FFFFFF" }}
// // //         >
// // //           <div className="grid sm:grid-cols-[1fr_auto] relative">
// // //             <div
// // //               className="hidden sm:block absolute top-0 bottom-0 right-[220px] border-l border-dashed"
// // //               style={{ borderColor: "#D7DCE5" }}
// // //             />

// // //             <div className="p-8 sm:p-10">
// // //               <p className="font-['JetBrains_Mono'] text-[11px] tracking-widest text-[#8A6A18] mb-3">
// // //                 READY WHEN YOU ARE
// // //               </p>
// // //               <h3 className="font-['Fraunces'] font-semibold text-[#0B1220] text-[26px] sm:text-[30px] leading-snug mb-3">
// // //                 Tell us the headcount. We'll find the route.
// // //               </h3>
// // //               <p className="text-[14px] text-[#5B6472] leading-relaxed max-w-md">
// // //                 One executive or a thousand skilled workers, local or overseas
// // //                 — a recruitment specialist will map the fastest compliant path
// // //                 to your first day of coverage.
// // //               </p>
// // //             </div>

// // //             <div
// // //               className="p-8 sm:p-10 sm:pl-6 flex flex-col justify-center gap-3 sm:w-[220px] border-t sm:border-t-0"
// // //               style={{ borderColor: "#D7DCE5" }}
// // //             >
// // //               <motion.button
// // //                 whileHover={{ y: -1 }}
// // //                 whileTap={{ scale: 0.98 }}
// // //                 onClick={() => navigate("/contact")}
// // //                 className="flex items-center justify-center gap-2 bg-[#12233F] text-white px-5 py-3.5 rounded-md text-[13px] font-semibold tracking-wide hover:bg-[#1B3A6B] transition-colors duration-200"
// // //               >
// // //                 Get a free consultation
// // //               </motion.button>
// // //               <button
// // //                 className="flex items-center justify-center gap-2 border px-5 py-3.5 rounded-md text-[13px] font-semibold tracking-wide text-[#12233F] hover:bg-[#EFF1F5] transition-colors duration-200"
// // //                 style={{ borderColor: "#D7DCE5" }}
// // //               >
// // //                 Download company profile
// // //                 <ArrowUpRight size={13} />
// // //               </button>
// // //             </div>
// // //           </div>
// // //         </motion.div>
// // //       </div>

// // //       {/* ── Office contact bar — matches the letterhead footer ──────────── */}
// // //       {/* <div className="relative bg-[#12233F] overflow-hidden">
// // //         <div
// // //           className="absolute -bottom-6 -left-6 w-40 h-40 pointer-events-none"
// // //           style={{
// // //             background: "linear-gradient(-45deg, transparent 48%, #C9A227 50%, #8A6A18 100%)",
// // //             clipPath: "polygon(0 30%, 70% 100%, 0 100%)",
// // //           }}
// // //         />
// // //         <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 lg:px-10 py-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8">
// // //           <div className="flex items-start gap-3">
// // //             <MapPin size={16} className="text-[#C9A227] flex-shrink-0 mt-[3px]" />
// // //             <p className="text-[13px] text-white/80 leading-relaxed">
// // //               {OFFICE.addressLines.map((line) => (
// // //                 <span key={line} className="block">
// // //                   {line}
// // //                 </span>
// // //               ))}
// // //             </p>
// // //           </div>
// // //           <span className="hidden sm:block w-px self-stretch bg-white/15" />
// // //           <div className="flex items-center gap-3">
// // //             <Phone size={16} className="text-[#C9A227] flex-shrink-0" />
// // //             <span className="font-['JetBrains_Mono'] text-[14px] text-white">{OFFICE.phone}</span>
// // //           </div>
// // //         </div> */}
// // //       {/* </div> */}
// // //     </section>
// // //   );
// // // }

// // import { motion } from "framer-motion";
// // import { useNavigate } from "react-router-dom";
// // import {
// //   MapPin,
// //   Home,
// //   Clock,
// //   Globe,
// //   Megaphone,
// //   Search,
// //   Check,
// //   ArrowRight,
// //   Phone,
// // } from "lucide-react";

// // /* ─── Brand palette (matches Navbar.jsx / Footer.jsx / HeroSection.jsx / StatsSection.jsx / AboutPreviewSection.jsx / RecruitmentProcessSection.jsx) ─── */
// // const BRAND = {
// //   navy: "#0d2a56",
// //   navyDark: "#081a38",
// //   royal: "#1d4fa0",
// //   gold: "#d1a125",
// // };

// // const STATS = [
// //   { value: "7+", label: "Years operating" },
// //   { value: "20K+", label: "Candidates placed" },
// //   { value: "28+", label: "Source countries" },
// //   { value: "98%", label: "Client retention" },
// // ];

// // const SERVICES = [
// //   {
// //     category: "local",
// //     code: "01",
// //     icon: MapPin,
// //     title: "Local Recruitment",
// //     tagline: "Talent already in-market, ready to start",
// //     description:
// //       "Placements drawn from Kuwait's local labour market for roles that need someone in the seat fast, from a pre-screened pool kept on standby.",
// //     features: ["Pre-screened local pool", "Shortlist within 72 hours", "Immediate onboarding"],
// //   },
// //   {
// //     category: "local",
// //     code: "02",
// //     icon: Home,
// //     title: "Domestic Recruitment",
// //     tagline: "Household and facility roles, vetted first",
// //     description:
// //       "Housemaids, nannies, drivers, cooks and caregivers, each background-checked and reference-verified before introduction.",
// //     features: ["Housemaids & nannies", "Drivers, cooks & chefs", "Elderly caregivers & gardeners"],
// //   },
// //   {
// //     category: "local",
// //     code: "03",
// //     icon: Clock,
// //     title: "Temporary Staffing",
// //     tagline: "Short-term coverage without the admin",
// //     description:
// //       "Workers for seasonal peaks or project surges, contracted and paid through us so your team carries no extra HR overhead.",
// //     features: ["Payroll handled end-to-end", "Seasonal surge coverage", "Compliant short-term contracts"],
// //   },
// //   {
// //     category: "abroad",
// //     code: "04",
// //     icon: Globe,
// //     title: "Overseas Recruitment",
// //     tagline: "Sourced abroad, documented before departure",
// //     description:
// //       "Access to talent pools across Asia, Africa, Europe and the Middle East, with medical fitness and visa paperwork cleared before departure.",
// //     features: ["28+ approved source countries", "Visa & PDOS assistance", "Medical & documentation handling"],
// //   },
// //   {
// //     category: "abroad",
// //     code: "05",
// //     icon: Megaphone,
// //     title: "Mass Recruitment Campaigns",
// //     tagline: "On-site interviews, trade tests, same-day offers",
// //     isNew: true,
// //     description:
// //       "We run interviews where candidates are: face-to-face rounds and trade tests on-site, offers made the same day, deployment in 25–30 days.",
// //     features: ["On-site interviews & trade tests", "500–5,000+ per campaign", "25–30 day deployment"],
// //   },
// //   {
// //     category: "abroad",
// //     code: "06",
// //     icon: Search,
// //     title: "Executive Search",
// //     tagline: "Senior hires, sourced without a job posting",
// //     description:
// //       "Confidential headhunting for senior and C-suite roles, reaching passive candidates through direct outreach rather than an open listing.",
// //     features: ["Passive candidate outreach", "Psychometric assessment", "Full confidentiality"],
// //   },
// // ];

// // const CATEGORIES = {
// //   local: { name: "Recruitment within Kuwait", caption: "Filled from the local market", color: BRAND.navy },
// //   abroad: { name: "Recruitment from abroad", caption: "Sourced from 28+ countries", color: BRAND.gold },
// // };

// // const OFFICE = {
// //   addressLines: ["Hawalli, Block 11, Koutiba Street,", "Building 21, Beside Grand Hyper Market,", "Office No. 8, Kuwait"],
// //   phone: "+965 50987778",
// // };

// // // ─── Service card ────────────────────────────────────────────────────────────

// // function ServiceCard({ service, index }) {
// //   const Icon = service.icon;
// //   const accent = CATEGORIES[service.category].color;

// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 16 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true, margin: "-40px" }}
// //       transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
// //       className="h-full rounded-[16px] p-6 sm:p-7 border flex flex-col"
// //       style={{ borderColor: "rgba(13,42,86,0.1)" }}
// //     >
// //       <div className="flex items-start justify-between mb-5">
// //         <span
// //           className="w-11 h-11 rounded-[11px] flex items-center justify-center flex-shrink-0"
// //           style={{ background: `${accent}12` }}
// //         >
// //           <Icon size={19} strokeWidth={1.8} style={{ color: accent }} />
// //         </span>
// //         <div className="flex items-center gap-2">
// //           {service.isNew && (
// //             <span
// //               className="text-[10px] font-bold px-2 py-[3px] rounded-full"
// //               style={{ background: `${BRAND.gold}18`, color: BRAND.gold }}
// //             >
// //               New
// //             </span>
// //           )}
// //           <span className="font-mono text-[11px]" style={{ color: "rgba(13,42,86,0.3)" }}>
// //             {service.code}
// //           </span>
// //         </div>
// //       </div>

// //       <h3
// //         className="font-bold text-[17.5px] text-gray-900 mb-1.5 leading-snug"
// //         style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
// //       >
// //         {service.title}
// //       </h3>
// //       <p className="text-[12.5px] font-semibold mb-3" style={{ color: accent }}>
// //         {service.tagline}
// //       </p>
// //       <p className="text-[13.5px] text-gray-500 leading-relaxed mb-5">{service.description}</p>

// //       <ul className="mt-auto flex flex-col gap-2 pt-4 border-t" style={{ borderColor: "rgba(13,42,86,0.08)" }}>
// //         {service.features.map((f) => (
// //           <li key={f} className="flex items-start gap-2 text-[12.5px] text-gray-600">
// //             <Check size={13} style={{ color: accent, flexShrink: 0, marginTop: "3px" }} />
// //             {f}
// //           </li>
// //         ))}
// //       </ul>
// //     </motion.div>
// //   );
// // }

// // // ─── Category group ──────────────────────────────────────────────────────────

// // function CategoryGroup({ categoryKey }) {
// //   const cat = CATEGORIES[categoryKey];
// //   const items = SERVICES.filter((s) => s.category === categoryKey);

// //   return (
// //     <div className="mb-14 last:mb-0">
// //       <div className="flex items-baseline justify-between gap-4 pb-4 mb-6 border-b" style={{ borderColor: "rgba(13,42,86,0.1)" }}>
// //         <div className="flex items-baseline gap-3">
// //           <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cat.color }} />
// //           <h3 className="font-bold text-[19px] sm:text-[21px] text-gray-900" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
// //             {cat.name}
// //           </h3>
// //         </div>
// //         <span className="hidden sm:block text-[12.5px] text-gray-400">{cat.caption}</span>
// //       </div>

// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
// //         {items.map((service, i) => (
// //           <ServiceCard key={service.code} service={service} index={i} />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// // // ─── Main Section ────────────────────────────────────────────────────────────

// // export default function ServicesSection() {
// //   const navigate = useNavigate();

// //   return (
// //     <section className="relative py-16 sm:py-24 bg-white">
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
// //       `}</style>

// //       <div className="max-w-[1180px] mx-auto px-4 sm:px-8 lg:px-12">
// //         {/* ── Header ────────────────────────────────────────────────────── */}
// //         <div className="max-w-[640px] mb-10 sm:mb-12">
// //           <p className="text-[12.5px] font-semibold mb-4" style={{ color: BRAND.royal }}>
// //             Our services
// //           </p>
// //           <h2
// //             className="font-black text-gray-900 leading-tight tracking-tight mb-4"
// //             style={{ fontSize: "clamp(26px, 3.6vw, 40px)", fontFamily: "'Playfair Display', Georgia, serif" }}
// //           >
// //             Where does your next hire come from?
// //           </h2>
// //           <p className="text-[14.5px] leading-relaxed text-gray-500">
// //             Some roles are filled from Kuwait's own market. Others are sourced
// //             from 28 countries and flown in. Every service below runs through
// //             the same team, from first interview to first day.
// //           </p>
// //         </div>

// //         {/* ── Stat strip ────────────────────────────────────────────────── */}
// //         <div className="flex flex-wrap gap-x-10 gap-y-4 mb-14 pb-10 border-b" style={{ borderColor: "rgba(13,42,86,0.08)" }}>
// //           {STATS.map((s) => (
// //             <div key={s.label} className="flex items-baseline gap-2">
// //               <span
// //                 className="font-black text-[24px] sm:text-[28px] leading-none"
// //                 style={{ color: BRAND.navy, fontFamily: "'Playfair Display', Georgia, serif" }}
// //               >
// //                 {s.value}
// //               </span>
// //               <span className="text-[12px] text-gray-400 uppercase tracking-wide">{s.label}</span>
// //             </div>
// //           ))}
// //         </div>

// //         {/* ── Service catalog ──────────────────────────────────────────── */}
// //         <CategoryGroup categoryKey="local" />
// //         <CategoryGroup categoryKey="abroad" />

// //         {/* ── Closing panel ─────────────────────────────────────────────── */}
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
// //           className="mt-4 rounded-[16px] p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6"
// //           style={{ background: BRAND.navyDark }}
// //         >
// //           <div className="text-center sm:text-left max-w-md">
// //             <p
// //               className="font-black text-white leading-tight mb-1.5"
// //               style={{ fontSize: "clamp(18px, 2.4vw, 24px)", fontFamily: "'Playfair Display', Georgia, serif" }}
// //             >
// //               Tell us the headcount. We'll find the route.
// //             </p>
// //             <p className="text-[13.5px]" style={{ color: "rgba(255,255,255,0.55)" }}>
// //               One executive or a thousand skilled workers, local or overseas
// //               — we'll map the fastest compliant path to your first day of coverage.
// //             </p>
// //           </div>

// //           <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0 w-full sm:w-auto">
// //             <motion.button
// //               whileHover={{ y: -1 }}
// //               whileTap={{ scale: 0.98 }}
// //               onClick={() => navigate("/contact")}
// //               className="inline-flex items-center justify-center gap-2 text-[13px] font-bold px-6 py-3.5 rounded-[10px] w-full sm:w-auto"
// //               style={{ background: BRAND.gold, color: BRAND.navyDark }}
// //             >
// //               Get a free consultation
// //               <ArrowRight size={15} />
// //             </motion.button>
// //             <button
// //               className="inline-flex items-center justify-center gap-2 text-[13px] font-bold px-6 py-3.5 rounded-[10px] border w-full sm:w-auto text-white"
// //               style={{ borderColor: "rgba(255,255,255,0.25)" }}
// //             >
// //               Download company profile
// //             </button>
// //           </div>
// //         </motion.div>

// //         {/* ── Office contact line ──────────────────────────────────────── */}
// //         {/* <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 text-gray-500">
// //           <div className="flex items-start gap-2.5">
// //             <MapPin size={15} style={{ color: BRAND.royal }} className="flex-shrink-0 mt-[3px]" />
// //             <p className="text-[13px] leading-relaxed">
// //               {OFFICE.addressLines.map((line) => (
// //                 <span key={line} className="block">{line}</span>
// //               ))}
// //             </p>
// //           </div>
// //           <div className="flex items-center gap-2.5">
// //             <Phone size={15} style={{ color: BRAND.royal }} className="flex-shrink-0" />
// //             <span className="text-[13px] font-medium text-gray-700">{OFFICE.phone}</span>
// //           </div>
// //         </div> */}
// //       </div>
// //     </section>
// //   );
// // }

// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import {
//   MapPin,
//   Home,
//   Clock,
//   Globe,
//   Megaphone,
//   Search,
//   Check,
//   ArrowRight,
// } from "lucide-react";

// /* ─── Brand palette ─── */
// const BRAND = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#d1a125",
// };

// const STATS = [
//   { value: "7+", label: "Years operating" },
//   { value: "20K+", label: "Candidates placed" },
//   { value: "28+", label: "Source countries" },
//   { value: "98%", label: "Client retention" },
// ];

// const SERVICES = [
//   {
//     category: "local",
//     code: "01",
//     icon: MapPin,
//     title: "Local Recruitment",
//     tagline: "Talent already in-market, ready to start",
//     description:
//       "Placements drawn from Kuwait's local labour market for roles that need someone in the seat fast, from a pre-screened pool kept on standby.",
//     features: ["Pre-screened local pool", "Shortlist within 72 hours", "Immediate onboarding"],
//   },
//   {
//     category: "local",
//     code: "02",
//     icon: Home,
//     title: "Domestic Recruitment",
//     tagline: "Household and facility roles, vetted first",
//     description:
//       "Housemaids, nannies, drivers, cooks and caregivers, each background-checked and reference-verified before introduction.",
//     features: ["Housemaids & nannies", "Drivers, cooks & chefs", "Elderly caregivers & gardeners"],
//   },
//   {
//     category: "local",
//     code: "03",
//     icon: Clock,
//     title: "Temporary Staffing",
//     tagline: "Short-term coverage without the admin",
//     description:
//       "Workers for seasonal peaks or project surges, contracted and paid through us so your team carries no extra HR overhead.",
//     features: ["Payroll handled end-to-end", "Seasonal surge coverage", "Compliant short-term contracts"],
//   },
//   {
//     category: "abroad",
//     code: "04",
//     icon: Globe,
//     title: "Overseas Recruitment",
//     tagline: "Sourced abroad, documented before departure",
//     description:
//       "Access to talent pools across Asia, Africa, Europe and the Middle East, with medical fitness and visa paperwork cleared before departure.",
//     features: ["28+ approved source countries", "Visa & PDOS assistance", "Medical & documentation handling"],
//   },
//   {
//     category: "abroad",
//     code: "05",
//     icon: Megaphone,
//     title: "Mass Recruitment Campaigns",
//     tagline: "On-site interviews, trade tests, same-day offers",
//     isNew: true,
//     description:
//       "We run interviews where candidates are: face-to-face rounds and trade tests on-site, offers made the same day, deployment in 25–30 days.",
//     features: ["On-site interviews & trade tests", "500–5,000+ per campaign", "25–30 day deployment"],
//   },
//   {
//     category: "abroad",
//     code: "06",
//     icon: Search,
//     title: "Executive Search",
//     tagline: "Senior hires, sourced without a job posting",
//     description:
//       "Confidential headhunting for senior and C-suite roles, reaching passive candidates through direct outreach rather than an open listing.",
//     features: ["Passive candidate outreach", "Psychometric assessment", "Full confidentiality"],
//   },
// ];

// const CATEGORIES = {
//   local: { name: "Recruitment within Kuwait", caption: "Filled from the local market", color: BRAND.navy },
//   abroad: { name: "Recruitment from abroad", caption: "Sourced from 28+ countries", color: BRAND.gold },
// };

// // ─── Service card ────────────────────────────────────────────────────────────

// function ServiceCard({ service, index }) {
//   const Icon = service.icon;
//   const accent = CATEGORIES[service.category].color;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 16 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-40px" }}
//       transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
//       className="h-full rounded-2xl p-5 sm:p-6 border flex flex-col bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
//       style={{ borderColor: "rgba(13,42,86,0.1)" }}
//     >
//       <div className="flex items-start justify-between mb-4">
//         <span
//           className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
//           style={{ background: `${accent}12` }}
//         >
//           <Icon size={18} strokeWidth={1.8} style={{ color: accent }} />
//         </span>
//         <div className="flex items-center gap-2">
//           {service.isNew && (
//             <span
//               className="text-[10px] font-bold px-2 py-[2px] rounded-full uppercase tracking-wider"
//               style={{ background: `${BRAND.gold}18`, color: BRAND.gold }}
//             >
//               New
//             </span>
//           )}
//           <span className="font-mono text-[11px] font-medium" style={{ color: "rgba(13,42,86,0.35)" }}>
//             {service.code}
//           </span>
//         </div>
//       </div>

//       <h3
//         className="font-bold text-[16px] xl:text-[17px] text-gray-900 mb-1 leading-snug font-playfair"
//       >
//         {service.title}
//       </h3>
//       <p className="text-[12px] xl:text-[12.5px] font-semibold mb-2.5" style={{ color: accent }}>
//         {service.tagline}
//       </p>
//       <p className="text-[13px] xl:text-[13.5px] text-gray-500 leading-relaxed mb-4 flex-grow">
//         {service.description}
//       </p>

//       <ul className="mt-auto flex flex-col gap-2 pt-3.5 border-t" style={{ borderColor: "rgba(13,42,86,0.08)" }}>
//         {service.features.map((f) => (
//           <li key={f} className="flex items-start gap-2 text-[12px] xl:text-[12.5px] text-gray-600">
//             <Check size={13} style={{ color: accent, flexShrink: 0, marginTop: "2px" }} />
//             <span>{f}</span>
//           </li>
//         ))}
//       </ul>
//     </motion.div>
//   );
// }

// // ─── Category group ──────────────────────────────────────────────────────────

// function CategoryGroup({ categoryKey }) {
//   const cat = CATEGORIES[categoryKey];
//   const items = SERVICES.filter((s) => s.category === categoryKey);

//   return (
//     <div className="mb-10 xl:mb-12 last:mb-0">
//       <div className="flex items-baseline justify-between gap-4 pb-3 mb-5 border-b" style={{ borderColor: "rgba(13,42,86,0.1)" }}>
//         <div className="flex items-baseline gap-2.5">
//           <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cat.color }} />
//           <h3 className="font-bold text-[18px] sm:text-[20px] text-gray-900 font-playfair">
//             {cat.name}
//           </h3>
//         </div>
//         <span className="hidden sm:block text-[12px] text-gray-400 font-medium">{cat.caption}</span>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
//         {items.map((service, i) => (
//           <ServiceCard key={service.code} service={service} index={i} />
//         ))}
//       </div>
//     </div>
//   );
// }

// // ─── Main Section ────────────────────────────────────────────────────────────

// export default function ServicesSection() {
//   const navigate = useNavigate();

//   return (
//     <section className="relative py-12 sm:py-16 xl:py-20 bg-white">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
//         .font-playfair { font-family: 'Playfair Display', Georgia, serif; }
//       `}</style>

//       <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
//         {/* ── Header ────────────────────────────────────────────────────── */}
//         <div className="max-w-[600px] mb-8 sm:mb-10">
//           <p className="text-[12px] xl:text-[12.5px] font-bold uppercase tracking-wider mb-2" style={{ color: BRAND.royal }}>
//             Our services
//           </p>
//           <h2
//             className="font-black text-gray-900 leading-tight tracking-tight mb-3 font-playfair"
//             style={{ fontSize: "clamp(24px, 2.8vw, 36px)" }}
//           >
//             Where does your next hire come from?
//           </h2>
//           <p className="text-[13.5px] xl:text-[14.5px] leading-relaxed text-gray-500">
//             Some roles are filled from Kuwait's own market. Others are sourced
//             from 28 countries and flown in. Every service below runs through
//             the same team, from first interview to first day.
//           </p>
//         </div>

//         {/* ── Stat strip ────────────────────────────────────────────────── */}
//         <div className="flex flex-wrap items-center justify-between gap-6 mb-10 pb-8 border-b" style={{ borderColor: "rgba(13,42,86,0.08)" }}>
//           {STATS.map((s) => (
//             <div key={s.label} className="flex items-baseline gap-2">
//               <span
//                 className="font-black text-[22px] sm:text-[26px] leading-none font-playfair"
//                 style={{ color: BRAND.navy }}
//               >
//                 {s.value}
//               </span>
//               <span className="text-[11px] xl:text-[12px] text-gray-400 font-semibold uppercase tracking-wider">{s.label}</span>
//             </div>
//           ))}
//         </div>

//         {/* ── Service catalog ──────────────────────────────────────────── */}
//         <CategoryGroup categoryKey="local" />
//         <CategoryGroup categoryKey="abroad" />

//         {/* ── Closing panel ─────────────────────────────────────────────── */}
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//           className="mt-6 rounded-2xl p-6 sm:p-8 xl:p-9 flex flex-col md:flex-row items-center justify-between gap-6"
//           style={{ background: BRAND.navyDark }}
//         >
//           <div className="text-center md:text-left max-w-lg">
//             <p
//               className="font-black text-white leading-tight mb-2 font-playfair"
//               style={{ fontSize: "clamp(18px, 2vw, 22px)" }}
//             >
//               Tell us the headcount. We'll find the route.
//             </p>
//             <p className="text-[13px] xl:text-[13.5px] leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>
//               One executive or a thousand skilled workers, local or overseas
//               — we'll map the fastest compliant path to your first day of coverage.
//             </p>
//           </div>

//           <div className="flex flex-col sm:flex-row items-center gap-3 flex-shrink-0 w-full md:w-auto">
//             <motion.button
//               whileHover={{ y: -1 }}
//               whileTap={{ scale: 0.98 }}
//               onClick={() => navigate("/contact")}
//               className="inline-flex items-center justify-center gap-2 text-[13px] font-bold px-5 py-3 rounded-xl w-full sm:w-auto shadow-md transition-all duration-200"
//               style={{ background: BRAND.gold, color: BRAND.navyDark }}
//             >
//               Get a free consultation
//               <ArrowRight size={14} />
//             </motion.button>
//             <button
//               className="inline-flex items-center justify-center gap-2 text-[13px] font-semibold px-5 py-3 rounded-xl border w-full sm:w-auto text-white hover:bg-white/5 transition-colors duration-200"
//               style={{ borderColor: "rgba(255,255,255,0.2)" }}
//             >
//               Download company profile
//             </button>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Home,
  Clock,
  Globe,
  Megaphone,
  Search,
  Check,
  ArrowRight,
} from "lucide-react";

/* ─── Brand palette ─── */
const BRAND = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  gold: "#d1a125",
};

const STATS = [
  { value: "7+", label: "Years operating" },
  { value: "20K+", label: "Candidates placed" },
  { value: "28+", label: "Source countries" },
  { value: "98%", label: "Client retention" },
];

const SERVICES = [
  {
    category: "local",
    code: "01",
    icon: MapPin,
    title: "Local Recruitment",
    tagline: "Talent already in-market, ready to start",
    description:
      "Placements drawn from Kuwait's local labour market for roles that need someone in the seat fast, from a pre-screened pool kept on standby.",
    features: ["Pre-screened local pool", "Shortlist within 72 hours", "Immediate onboarding"],
  },
  {
    category: "local",
    code: "02",
    icon: Home,
    title: "Domestic Recruitment",
    tagline: "Household and facility roles, vetted first",
    description:
      "Housemaids, nannies, drivers, cooks and caregivers, each background-checked and reference-verified before introduction.",
    features: ["Housemaids & nannies", "Drivers, cooks & chefs", "Elderly caregivers & gardeners"],
  },
  {
    category: "local",
    code: "03",
    icon: Clock,
    title: "Temporary Staffing",
    tagline: "Short-term coverage without the admin",
    description:
      "Workers for seasonal peaks or project surges, contracted and paid through us so your team carries no extra HR overhead.",
    features: ["Payroll handled end-to-end", "Seasonal surge coverage", "Compliant short-term contracts"],
  },
  {
    category: "abroad",
    code: "04",
    icon: Globe,
    title: "Overseas Recruitment",
    tagline: "Sourced abroad, documented before departure",
    description:
      "Access to talent pools across Asia, Africa, Europe and the Middle East, with medical fitness and visa paperwork cleared before departure.",
    features: ["28+ approved source countries", "Visa & PDOS assistance", "Medical & documentation handling"],
  },
  {
    category: "abroad",
    code: "05",
    icon: Megaphone,
    title: "Mass Recruitment Campaigns",
    tagline: "On-site interviews, trade tests, same-day offers",
    isNew: true,
    description:
      "We run interviews where candidates are: face-to-face rounds and trade tests on-site, offers made the same day, deployment in 25–30 days.",
    features: ["On-site interviews & trade tests", "500–5,000+ per campaign", "25–30 day deployment"],
  },
  {
    category: "abroad",
    code: "06",
    icon: Search,
    title: "Executive Search",
    tagline: "Senior hires, sourced without a job posting",
    description:
      "Confidential headhunting for senior and C-suite roles, reaching passive candidates through direct outreach rather than an open listing.",
    features: ["Passive candidate outreach", "Psychometric assessment", "Full confidentiality"],
  },
];

const CATEGORIES = {
  local: { name: "Recruitment within Kuwait", caption: "Filled from the local market", color: BRAND.navy },
  abroad: { name: "Recruitment from abroad", caption: "Sourced from 28+ countries", color: BRAND.gold },
};

// ─── Service card ────────────────────────────────────────────────────────────

function ServiceCard({ service, index }) {
  const Icon = service.icon;
  const accent = CATEGORIES[service.category].color;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="h-full rounded-2xl p-5 sm:p-6 lg:p-6 xl:p-7 border flex flex-col bg-white shadow-sm hover:shadow-md transition-shadow duration-200"
      style={{ borderColor: "rgba(13,42,86,0.1)" }}
    >
      <div className="flex items-start justify-between mb-4 lg:mb-5">
        <span
          className="w-10 h-10 lg:w-11 lg:h-11 xl:w-12 xl:h-12 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${accent}12` }}
        >
          <Icon className="w-[18px] h-[18px] lg:w-5 lg:h-5 xl:w-[22px] xl:h-[22px]" strokeWidth={1.8} style={{ color: accent }} />
        </span>
        <div className="flex items-center gap-2">
          {service.isNew && (
            <span
              className="text-[10px] lg:text-[11px] xl:text-[12px] font-bold px-2 py-[2px] lg:px-2.5 lg:py-[3px] rounded-full uppercase tracking-wider"
              style={{ background: `${BRAND.gold}18`, color: BRAND.gold }}
            >
              New
            </span>
          )}
          <span
            className="font-mono text-[11px] lg:text-[12px] xl:text-[13px] font-medium"
            style={{ color: "rgba(13,42,86,0.35)" }}
          >
            {service.code}
          </span>
        </div>
      </div>

      <h3 className="font-bold text-[16px] lg:text-[18px] xl:text-[20px] text-gray-900 mb-1.5 leading-snug font-playfair">
        {service.title}
      </h3>
      <p
        className="text-[12.5px] lg:text-[13.5px] xl:text-[14.5px] font-semibold mb-3 leading-snug"
        style={{ color: accent }}
      >
        {service.tagline}
      </p>
      <p className="text-[13px] lg:text-[14px] xl:text-[15px] text-gray-500 leading-relaxed mb-5 flex-grow">
        {service.description}
      </p>

      <ul
        className="mt-auto flex flex-col gap-2 lg:gap-2.5 pt-4 lg:pt-5 border-t"
        style={{ borderColor: "rgba(13,42,86,0.08)" }}
      >
        {service.features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-2.5 text-[12.5px] lg:text-[13.5px] xl:text-[14.5px] text-gray-600 leading-snug"
          >
            <Check
              className="w-[13px] h-[13px] lg:w-[15px] lg:h-[15px] xl:w-4 xl:h-4"
              style={{ color: accent, flexShrink: 0, marginTop: "3px" }}
            />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ─── Category group ──────────────────────────────────────────────────────────

function CategoryGroup({ categoryKey }) {
  const cat = CATEGORIES[categoryKey];
  const items = SERVICES.filter((s) => s.category === categoryKey);

  return (
    <div className="mb-10 lg:mb-12 xl:mb-14 last:mb-0">
      <div
        className="flex items-baseline justify-between gap-4 pb-3 lg:pb-4 mb-5 lg:mb-6 border-b"
        style={{ borderColor: "rgba(13,42,86,0.1)" }}
      >
        <div className="flex items-baseline gap-2.5 lg:gap-3">
          <span className="w-2 h-2 lg:w-2.5 lg:h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
          <h3 className="font-bold text-[18px] sm:text-[20px] lg:text-[22px] xl:text-[26px] text-gray-900 font-playfair">
            {cat.name}
          </h3>
        </div>
        <span className="hidden sm:block text-[12px] lg:text-[13px] xl:text-[14px] text-gray-400 font-medium">
          {cat.caption}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 xl:gap-7">
        {items.map((service, i) => (
          <ServiceCard key={service.code} service={service} index={i} />
        ))}
      </div>
    </div>
  );
}

// ─── Main Section ────────────────────────────────────────────────────────────

export default function ServicesSection() {
  const navigate = useNavigate();

  return (
    <section className="relative py-12 sm:py-16 lg:py-20 xl:py-24 bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
        .font-playfair { font-family: 'Playfair Display', Georgia, serif; }
      `}</style>

      <div className="max-w-[1240px] xl:max-w-[1320px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* ── Header ────────────────────────────────────────────────────── */}
        <div className="max-w-[600px] lg:max-w-[720px] xl:max-w-[780px] mb-8 sm:mb-10 lg:mb-12">
          <p
            className="text-[12px] lg:text-[13px] xl:text-[14px] font-bold uppercase tracking-wider mb-2.5"
            style={{ color: BRAND.royal }}
          >
            Our services
          </p>
          <h2
            className="font-black text-gray-900 leading-tight tracking-tight mb-4 font-playfair"
            style={{ fontSize: "clamp(26px, 3.2vw, 46px)" }}
          >
            Where does your next hire come from?
          </h2>
          <p className="text-[14px] lg:text-[15.5px] xl:text-[17px] leading-relaxed text-gray-500">
            Some roles are filled from Kuwait's own market. Others are sourced
            from 28 countries and flown in. Every service below runs through
            the same team, from first interview to first day.
          </p>
        </div>

        {/* ── Stat strip ────────────────────────────────────────────────── */}
        <div
          className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 mb-10 lg:mb-12 pb-8 lg:pb-10 border-b"
          style={{ borderColor: "rgba(13,42,86,0.08)" }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex items-baseline gap-2.5">
              <span
                className="font-black text-[24px] sm:text-[28px] lg:text-[32px] xl:text-[38px] leading-none font-playfair"
                style={{ color: BRAND.navy }}
              >
                {s.value}
              </span>
              <span className="text-[11px] lg:text-[12px] xl:text-[13px] text-gray-400 font-semibold uppercase tracking-wider">
                {s.label}
              </span>
            </div>
          ))}
        </div>

        {/* ── Service catalog ──────────────────────────────────────────── */}
        <CategoryGroup categoryKey="local" />
        <CategoryGroup categoryKey="abroad" />

        {/* ── Closing panel ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 lg:mt-10 rounded-2xl p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col md:flex-row items-center justify-between gap-6 lg:gap-10"
          style={{ background: BRAND.navyDark }}
        >
          <div className="text-center md:text-left max-w-lg lg:max-w-xl xl:max-w-2xl">
            <p
              className="font-black text-white leading-tight mb-3 font-playfair"
              style={{ fontSize: "clamp(20px, 2.4vw, 30px)" }}
            >
              Tell us the headcount. We'll find the route.
            </p>
            <p
              className="text-[13.5px] lg:text-[15px] xl:text-[16px] leading-relaxed"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              One executive or a thousand skilled workers, local or overseas
              — we'll map the fastest compliant path to your first day of coverage.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 lg:gap-4 flex-shrink-0 w-full md:w-auto">
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/contact")}
              className="inline-flex items-center justify-center gap-2 text-[13px] lg:text-[14px] xl:text-[15px] font-bold px-5 py-3 lg:px-6 lg:py-3.5 xl:px-7 xl:py-4 rounded-xl w-full sm:w-auto shadow-md transition-all duration-200"
              style={{ background: BRAND.gold, color: BRAND.navyDark }}
            >
              Get a free consultation
              <ArrowRight className="w-[14px] h-[14px] lg:w-4 lg:h-4" />
            </motion.button>
            <button
              className="inline-flex items-center justify-center gap-2 text-[13px] lg:text-[14px] xl:text-[15px] font-semibold px-5 py-3 lg:px-6 lg:py-3.5 xl:px-7 xl:py-4 rounded-xl border w-full sm:w-auto text-white hover:bg-white/5 transition-colors duration-200"
              style={{ borderColor: "rgba(255,255,255,0.2)" }}
            >
              Download company profile
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}