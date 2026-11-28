// // import { motion } from "framer-motion";
// // import {
// //   HardHat, Hotel, Stethoscope, ShieldCheck,
// //   Truck, ShoppingBag, Home, Wrench, ChevronRight,
// //   CalendarDays, Users, Globe, Building2,
// //   ArrowUpRight, Zap
// // } from "lucide-react";
// // import { useNavigate } from "react-router-dom";


// // const STATS = [
// //   { icon: CalendarDays, value: "18+", label: "Years Experience",  accent: "#154895" },
// //   { icon: Building2,    value: "500+", label: "Corporate Clients", accent: "#e62224" },
// //   { icon: Users,        value: "50K+", label: "Workers Placed",    accent: "#10b981" },
// //   { icon: Globe,        value: "42",   label: "Countries Served",  accent: "#f59e0b" },
// // ];


// // const INDUSTRIES = [
// //   {
// //     icon: HardHat,
// //     title: "Construction",
// //     sub: "Infrastructure & mega-project specialists for any scale.",
// //     roles: ["Civil Engineers", "Steel Fixers", "Masons", "Electricians"],
// //     accent: "#154895",
// //     tag: "High Demand",
// //   },
// //   {
// //     icon: Hotel,
// //     title: "Hospitality",
// //     sub: "5-star pre-screened talent for hotels and resorts.",
// //     roles: ["Managers", "Chefs", "Front Desk", "Housekeeping"],
// //     accent: "#b45309",
// //     tag: "GCC Focus",
// //   },
// //   {
// //     icon: Stethoscope,
// //     title: "Healthcare",
// //     sub: "Licensed and verified medical professionals worldwide.",
// //     roles: ["Nurses", "Lab Techs", "Physiotherapists", "Caregivers"],
// //     accent: "#e62224",
// //     tag: "Certified",
// //   },
// //   {
// //     icon: ShieldCheck,
// //     title: "Security",
// //     sub: "Trained, certified security personnel ready to deploy.",
// //     roles: ["Guards", "CCTV Operators", "Supervisors", "Cleaners"],
// //     accent: "#0891b2",
// //     tag: "Vetted",
// //   },
// //   {
// //     icon: Truck,
// //     title: "Logistics",
// //     sub: "Supply chain, warehousing and transportation experts.",
// //     roles: ["Warehouse Staff", "Forklift Ops", "HMV Drivers", "Inventory"],
// //     accent: "#7c3aed",
// //     tag: "Operational",
// //   },
// //   {
// //     icon: ShoppingBag,
// //     title: "Retail",
// //     sub: "Multilingual staff for luxury outlets and megastores.",
// //     roles: ["Sales Associates", "Store Managers", "Cashiers", "Merchandisers"],
// //     accent: "#059669",
// //     tag: "Multilingual",
// //   },
// //   {
// //     icon: Home,
// //     title: "Domestic",
// //     sub: "Background-verified home and facility staff.",
// //     roles: ["Housemaids", "Nannies", "Drivers", "Cooks"],
// //     accent: "#154895",
// //     tag: "Verified",
// //   },
// //   {
// //     icon: Wrench,
// //     title: "Technical / MEP",
// //     sub: "Skilled maintenance, MEP and workshop technicians.",
// //     roles: ["HVAC Techs", "Welders", "Painters", "Crane Operators"],
// //     accent: "#d97706",
// //     tag: "Skilled Trade",
// //   },
// // ];

 


// // function StatChip({ icon: Icon, value, label, accent, index }) {
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 16 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true }}
// //       transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
// //       className="flex-1 min-w-[140px] flex items-center gap-4 px-7 py-6 border-r last:border-r-0"
// //       style={{ borderColor: "rgba(21,72,149,0.08)" }}
// //     >
// //       <div
// //         className="w-11 h-11 rounded-[12px] flex items-center justify-center flex-shrink-0"
// //         style={{ background: `${accent}12` }}
// //       >
// //         <Icon size={19} color={accent} strokeWidth={1.8} />
// //       </div>
// //       <div>
// //         <div
// //           className="font-black leading-none mb-[3px]"
// //           style={{
// //             fontSize: "clamp(20px, 2.5vw, 28px)",
// //             color: accent,
// //             fontFamily: "'Playfair Display', Georgia, serif",
// //           }}
// //         >
// //           {value}
// //         </div>
// //         <div className="text-[12px] font-semibold" style={{ color: "#64748b" }}>{label}</div>
// //       </div>
// //     </motion.div>
// //   );
// // }


// // function IndustryCard({ ind, index, onHire }) {
// //   const Icon = ind.icon;
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 32 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true, margin: "-40px" }}
// //       transition={{ delay: index * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //       whileHover={{ y: -5, transition: { duration: 0.22 } }}
// //       className="group relative flex flex-col rounded-[22px] border overflow-hidden transition-all duration-300 cursor-pointer"
// //       style={{
// //         background: "rgba(255,255,255,0.88)",
// //         borderColor: "rgba(21,72,149,0.08)",
// //         backdropFilter: "blur(10px)",
// //       }}
// //       onMouseEnter={e => {
// //         e.currentTarget.style.borderColor = `${ind.accent}32`;
// //         e.currentTarget.style.boxShadow = `0 16px 48px ${ind.accent}14`;
// //       }}
// //       onMouseLeave={e => {
// //         e.currentTarget.style.borderColor = "rgba(21,72,149,0.08)";
// //         e.currentTarget.style.boxShadow = "none";
// //       }}
// //     >
// //       {/* Top accent bar */}
// //       <div
// //         className="h-[3px] w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400"
// //         style={{ background: `linear-gradient(90deg, ${ind.accent}, ${ind.accent}55)` }}
// //       />

// //       <div className="flex flex-col gap-4 p-7 flex-1">

// //         {/* Icon + tag */}
// //         <div className="flex items-start justify-between gap-2">
// //           <div
// //             className="w-12 h-12 rounded-[13px] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
// //             style={{ background: `${ind.accent}10` }}
// //           >
// //             <Icon size={21} color={ind.accent} strokeWidth={1.8} />
// //           </div>
// //           <span
// //             className="text-[10px] font-bold uppercase tracking-widest px-3 py-[5px] rounded-full flex-shrink-0"
// //             style={{
// //               background: `${ind.accent}0e`,
// //               color: ind.accent,
// //               border: `1px solid ${ind.accent}22`,
// //             }}
// //           >
// //             {ind.tag}
// //           </span>
// //         </div>

// //         {/* Title + sub */}
// //         <div>
// //           <h3
// //             className="font-bold text-[16px] mb-[6px] leading-snug transition-colors duration-250 group-hover:text-[#154895]"
// //             style={{ color: "#1e293b" }}
// //           >
// //             {ind.title}
// //           </h3>
// //           <p className="text-[12.5px] leading-relaxed" style={{ color: "#64748b" }}>
// //             {ind.sub}
// //           </p>
// //         </div>

// //         {/* Roles */}
// //         <div className="flex flex-wrap gap-[7px] mt-auto">
// //           {ind.roles.map((r) => (
// //             <span
// //               key={r}
// //               className="text-[10.5px] font-semibold px-3 py-[5px] rounded-full uppercase tracking-wide"
// //               style={{
// //                 background: "rgba(21,72,149,0.05)",
// //                 color: "#475569",
// //                 border: "1px solid rgba(21,72,149,0.08)",
// //               }}
// //             >
// //               {r}
// //             </span>
// //           ))}
// //         </div>

// //         {/* CTA link */}
// //         <motion.button
// //           onClick={() => onHire?.(ind)}
// //           className="inline-flex items-center gap-1.5 text-[12.5px] font-bold mt-3 self-start transition-colors duration-200"
// //           style={{ color: ind.accent }}
// //           whileHover={{ x: 3 }}
// //         >
// //           Hire Specialists
// //           <ArrowUpRight size={13} />
// //         </motion.button>
// //       </div>
// //     </motion.div>
// //   );
// // }


// // export default function Industries({ onHire, onContact }) {
// //    const navigate = useNavigate();
// //   return (
// //     <section
// //       className="relative py-16 overflow-hidden"
// //       style={{ background: "linear-gradient(160deg, #f4f8ff 0%, #fafbff 60%, #f0f4fc 100%)" }}
// //     >
     
// //       <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //         <div
// //           className="absolute rounded-full"
// //           style={{
// //             width: 800, height: 400,
// //             top: "5%", right: "-15%",
// //             background: "radial-gradient(ellipse, rgba(21,72,149,0.06) 0%, transparent 70%)",
// //             filter: "blur(80px)",
// //           }}
// //         />
// //         <div
// //           className="absolute rounded-full"
// //           style={{
// //             width: 500, height: 500,
// //             bottom: "0%", left: "-10%",
// //             background: "radial-gradient(circle, rgba(230,34,36,0.04) 0%, transparent 70%)",
// //             filter: "blur(60px)",
// //           }}
// //         />
// //         <div
// //           className="absolute inset-0 opacity-[0.022]"
// //           style={{
// //             backgroundImage: "radial-gradient(circle, #154895 1px, transparent 1px)",
// //             backgroundSize: "38px 38px",
// //           }}
// //         />
// //       </div>

// //       <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12" style={{ zIndex: 2 }}>

      
// //         <div className="max-w-[640px] mb-14">
// //           <motion.div
// //             initial={{ opacity: 0, y: 12 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.5 }}
// //             className="inline-flex items-center gap-2 mb-5 rounded-full px-4 py-[7px] border text-[12px] font-bold uppercase tracking-widest"
// //             style={{
// //               background: "rgba(21,72,149,0.06)",
// //               borderColor: "rgba(21,72,149,0.14)",
// //               color: "#154895",
// //             }}
// //           >
// //             <span
// //               className="w-[6px] h-[6px] rounded-full flex-shrink-0"
// //               style={{ background: "#e62224", animation: "pulse-dot 2s ease-in-out infinite" }}
// //             />
// //             Industries We Serve
// //           </motion.div>

// //           <motion.h2
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
// //             className="font-black text-gray-900 leading-[1.1] tracking-tight mb-4"
// //             style={{
// //               fontSize: "clamp(28px, 4vw, 44px)",
// //               fontFamily: "'Playfair Display', Georgia, serif",
// //             }}
// //           >
// //             Sector-Specific{" "}
// //             <span className="relative inline-block" style={{ color: "#154895" }}>
// //               Manpower Expertise
// //               <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 10" fill="none" style={{ height: 10 }}>
// //                 <motion.path
// //                   d="M2 7 Q45 2 80 7 Q115 12 155 5 Q195 0 230 6 Q260 11 298 5"
// //                   stroke="#e62224"
// //                   strokeWidth="2.5"
// //                   strokeLinecap="round"
// //                   fill="none"
// //                   initial={{ pathLength: 0 }}
// //                   whileInView={{ pathLength: 1 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}
// //                 />
// //               </svg>
// //             </span>
// //           </motion.h2>

// //           <motion.p
// //             initial={{ opacity: 0, y: 14 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ delay: 0.15, duration: 0.55 }}
// //             className="text-[15.5px] leading-relaxed"
// //             style={{ color: "#64748b" }}
// //           >
// //             Our recruiters are industry-specialists — not generalists. Pre-screened, trade-tested,
// //             and deployment-ready professionals for every sector you operate in.
// //           </motion.p>
// //         </div>

// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //           className="flex flex-wrap rounded-[20px] border mb-12 overflow-hidden"
// //           style={{
// //             background: "rgba(255,255,255,0.9)",
// //             borderColor: "rgba(21,72,149,0.1)",
// //             backdropFilter: "blur(16px)",
// //             boxShadow: "0 4px 24px rgba(21,72,149,0.07)",
// //           }}
// //         >
// //           {STATS.map((s, i) => (
// //             <StatChip key={s.label} {...s} index={i} />
// //           ))}
// //         </motion.div>

// //         {/* ── Industries grid ── */}
// //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-12">
// //           {INDUSTRIES.map((ind, i) => (
// //             <IndustryCard key={ind.title} ind={ind} index={i} onHire={onHire} />
// //           ))}
// //         </div>

      
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //           className="flex flex-col sm:flex-row items-center justify-between gap-6 rounded-[22px] px-8 sm:px-10 py-8 overflow-hidden relative"
// //           style={{
// //             background: "linear-gradient(135deg, #0a1f42 0%, #154895 60%, #1d5eaa 100%)",
// //             boxShadow: "0 20px 60px rgba(21,72,149,0.3)",
// //           }}
// //         >
      
// //           <div
// //             className="absolute inset-0 pointer-events-none"
// //             style={{
// //               background: "radial-gradient(ellipse at 10% 90%, rgba(230,34,36,0.18) 0%, transparent 50%)",
// //             }}
// //           />

// //           <div className="relative z-10 flex items-center gap-5">
// //             <div
// //               className="w-12 h-12 rounded-[13px] flex items-center justify-center flex-shrink-0"
// //               style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)" }}
// //             >
// //               <Zap size={20} color="rgba(255,255,255,0.85)" strokeWidth={1.8} />
// //             </div>
// //             <div>
// //               <p className="font-bold text-white text-[16px] leading-snug">
// //                 Don't see your sector?
// //               </p>
// //               <p className="text-[13px] mt-[3px]" style={{ color: "rgba(255,255,255,0.55)" }}>
// //                 We recruit across <strong style={{ color: "rgba(255,255,255,0.85)" }}>all industries</strong> — tell us what you need and we'll source it.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="relative z-10 flex items-center gap-3 flex-shrink-0">
// //             <motion.button
// //                onClick={() => navigate("/quote")}
// //               className="inline-flex items-center gap-2 text-[13.5px] font-bold px-6 py-3 rounded-[11px] text-white border-2 transition-all duration-200"
// //               style={{ borderColor: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)" }}
// //               whileHover={{ background: "rgba(255,255,255,0.2)", borderColor: "rgba(255,255,255,0.6)" }}
// //               whileTap={{ scale: 0.97 }}
// //             >
// //               Get a Free Quote
// //             </motion.button>
// //             <motion.button
// //                onClick={() => navigate("/contact")}
// //               className="inline-flex items-center gap-2 text-[13.5px] font-bold px-6 py-3 rounded-[11px] transition-all duration-200"
// //               style={{ background: "#ffffff", color: "#154895" }}
// //               whileHover={{ background: "#e8f0fd", scale: 1.02 }}
// //               whileTap={{ scale: 0.97 }}
// //             >
// //               Request Manpower
// //               <ChevronRight size={14} />
// //             </motion.button>
// //           </div>
// //         </motion.div>

// //       </div>

// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
// //         @keyframes pulse-dot {
// //           0%, 100% { transform: scale(1); opacity: 1; }
// //           50% { transform: scale(1.5); opacity: 0.6; }
// //         }
// //       `}</style>
// //     </section>
// //   );
// // }

// import { useRef, useState, useId } from "react";
// import { motion, AnimatePresence, MotionConfig } from "framer-motion";
// import {
//   HardHat,
//   Hotel,
//   Stethoscope,
//   ShieldCheck,
//   Truck,
//   ShoppingBag,
//   Home,
//   Wrench,
//   Check,
//   ArrowRight,
//   ArrowUpRight,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// /* ─────────────────────────────────────────────────────────
//    Design tokens
//    A staffing brief calls for a palette that reads as
//    established and credit-worthy rather than "startup" — deep
//    navy for institutional trust, a single restrained gold for
//    distinction, and a warm off-white rather than clinical grey.
// ───────────────────────────────────────────────────────── */
// const BRAND = {
//   navy: "#0d2a56",
//   navyDeep: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#b3852c",
//   goldSoft: "#d9b571",
//   paper: "#f7f5f0",
//   ink: "#1c2430",
// };

// const EASE = [0.22, 1, 0.36, 1];
// const VIEW_CONFIG = { once: true, margin: "-80px" };

// const reveal = {
//   hidden: { opacity: 0, y: 14 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// };

// const stagger = (staggerChildren = 0.08) => ({
//   hidden: {},
//   visible: { transition: { staggerChildren } },
// });

// /* ─── Industry data ─── */
// const INDUSTRIES = [
//   {
//     id: "construction",
//     icon: HardHat,
//     title: "Construction & Infrastructure",
//     sub: "Qualified civil engineers, trade-certified specialists, and skilled labor for large-scale enterprise projects.",
//     roles: ["Civil Engineers", "Steel Fixers", "Masons", "Certified Electricians"],
//   },
//   {
//     id: "hospitality",
//     icon: Hotel,
//     title: "Hospitality & Leisure",
//     sub: "Vetted service talent for luxury hotels, fine dining establishments, and international resort chains.",
//     roles: ["Hospitality Managers", "Executive Chefs", "Front Desk Ops", "Housekeeping Leads"],
//   },
//   {
//     id: "healthcare",
//     icon: Stethoscope,
//     title: "Healthcare & Life Sciences",
//     sub: "Credentialed medical professionals and allied healthcare practitioners compliant with global standards.",
//     roles: ["Registered Nurses", "Lab Technicians", "Physiotherapists", "Clinical Caregivers"],
//   },
//   {
//     id: "security",
//     icon: ShieldCheck,
//     title: "Facility & Security Services",
//     sub: "Licensed security units and facility management personnel trained for rapid operational deployment.",
//     roles: ["Security Officers", "CCTV Technicians", "Facility Supervisors", "Safety Personnel"],
//   },
//   {
//     id: "logistics",
//     icon: Truck,
//     title: "Logistics & Supply Chain",
//     sub: "End-to-end workforce solutions for distribution centers, fleet management, and port facilities.",
//     roles: ["Warehouse Managers", "Forklift Operators", "Heavy Drivers", "Inventory Clerks"],
//   },
//   {
//     id: "retail",
//     icon: ShoppingBag,
//     title: "Retail & Consumer Experience",
//     sub: "Multilingual, customer-centric retail staff for high-end outlets, boutiques, and regional chains.",
//     roles: ["Sales Associates", "Store Managers", "Cashiers", "Visual Merchandisers"],
//   },
//   {
//     id: "domestic",
//     icon: Home,
//     title: "Private Household & Estates",
//     sub: "Thoroughly background-checked estate personnel, domestic managers, and specialized care providers.",
//     roles: ["Estate Managers", "Private Nurses", "Personal Drivers", "Executive Chefs"],
//   },
//   {
//     id: "mep",
//     icon: Wrench,
//     title: "Technical Services & MEP",
//     sub: "Certified mechanical, electrical, and plumbing technicians for complex industrial maintenance.",
//     roles: ["HVAC Specialists", "Certified Welders", "MEP Supervisors", "Machinery Operators"],
//   },
// ];

// /* ─── Quiet background texture — one restrained device, not decoration piled on ─── */
// function FieldTexture() {
//   return (
//     <svg
//       className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
//       aria-hidden="true"
//     >
//       <defs>
//         <pattern id="industries-dots" width="26" height="26" patternUnits="userSpaceOnUse">
//           <circle cx="1.4" cy="1.4" r="1.4" fill={BRAND.navy} fillOpacity="0.08" />
//         </pattern>
//       </defs>
//       <rect width="100%" height="100%" fill="url(#industries-dots)" />
//     </svg>
//   );
// }

// /* ─── Detail panel ─── */
// function SectorPanel({ sector, panelId, tabId, onHire }) {
//   const Icon = sector.icon;

//   return (
//     <div
//       id={panelId}
//       role="tabpanel"
//       aria-labelledby={tabId}
//       tabIndex={0}
//       className="relative flex h-full flex-col justify-between overflow-hidden rounded-sm p-8 sm:p-11 lg:p-14 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
//       style={{ backgroundColor: BRAND.navyDeep }}
//     >
//       <div
//         className="pointer-events-none absolute inset-x-0 top-0 h-px"
//         style={{ background: `linear-gradient(90deg, transparent, ${BRAND.goldSoft}66, transparent)` }}
//         aria-hidden="true"
//       />

//       <AnimatePresence mode="wait">
//         <motion.div
//           key={sector.id}
//           initial={{ opacity: 0, y: 8 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0, y: -8 }}
//           transition={{ duration: 0.3, ease: EASE }}
//           className="relative z-10 flex flex-1 flex-col justify-between"
//         >
//           <div>
//             <span
//               className="flex h-11 w-11 items-center justify-center rounded-sm border"
//               style={{ borderColor: "rgba(217,181,113,0.35)", color: BRAND.goldSoft }}
//             >
//               <Icon size={20} strokeWidth={1.6} />
//             </span>

//             <h3
//               className="mt-7 text-[1.7rem] leading-tight text-white sm:text-3xl lg:text-[2.4rem]"
//               style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
//             >
//               {sector.title}
//             </h3>
//             <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300 sm:text-base">
//               {sector.sub}
//             </p>

//             <div className="mt-9 border-t border-white/10 pt-6">
//               <p className="text-[13px] text-slate-400">Roles we place most often</p>
//               <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
//                 {sector.roles.map((role) => (
//                   <li key={role} className="flex items-start gap-2.5 text-[15px] text-slate-100">
//                     <Check size={14} strokeWidth={2.5} className="mt-[3px] flex-shrink-0" style={{ color: BRAND.goldSoft }} />
//                     {role}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>

//           <div className="mt-10 pt-2">
//             <button
//               type="button"
//               onClick={() => onHire(sector)}
//               className="group inline-flex items-center gap-2.5 border-b pb-1 text-[15px] font-medium text-white transition-colors duration-200 hover:text-amber-200 focus-visible:outline-none"
//               style={{ borderColor: "rgba(217,181,113,0.5)" }}
//             >
//               Request {sector.title.split(" & ")[0]} staff
//               <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" style={{ color: BRAND.goldSoft }} />
//             </button>
//           </div>
//         </motion.div>
//       </AnimatePresence>
//     </div>
//   );
// }

// /* ════════════════════════════════════════════════════════
//    Industries section
// ════════════════════════════════════════════════════════ */
// export default function Industries({ onHire }) {
//   const navigate = useNavigate();
//   const [activeTab, setActiveTab] = useState(0);
//   const tabRefs = useRef([]);
//   const idPrefix = useId();

//   const currentSector = INDUSTRIES[activeTab];

//   const handleHireAction = (sector) => {
//     if (onHire) onHire(sector);
//     else navigate("/contact", { state: { sector: sector.title } });
//   };

//   const handleKeyDown = (e) => {
//     const total = INDUSTRIES.length;
//     let next = null;
//     switch (e.key) {
//       case "ArrowDown":
//       case "ArrowRight":
//         next = (activeTab + 1) % total;
//         break;
//       case "ArrowUp":
//       case "ArrowLeft":
//         next = (activeTab - 1 + total) % total;
//         break;
//       case "Home":
//         next = 0;
//         break;
//       case "End":
//         next = total - 1;
//         break;
//       default:
//         return;
//     }
//     e.preventDefault();
//     setActiveTab(next);
//     tabRefs.current[next]?.focus();
//   };

//   return (
//     <MotionConfig reducedMotion="user">
//       <section className="relative overflow-hidden py-20 sm:py-28" style={{ backgroundColor: BRAND.paper }}>
//         <FieldTexture />

//         <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           {/* Header */}
//           <motion.div
//             variants={stagger(0.12)}
//             initial="hidden"
//             whileInView="visible"
//             viewport={VIEW_CONFIG}
//             className="grid gap-6 border-b pb-10 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-14"
//             style={{ borderColor: "rgba(13,42,86,0.12)" }}
//           >
//             <div className="lg:col-span-7">
//               <motion.h2
//                 variants={reveal}
//                 className="text-[2.1rem] leading-[1.1] sm:text-[2.6rem] lg:text-[3.1rem]"
//                 style={{ fontFamily: "'Playfair Display', Georgia, serif", color: BRAND.navy }}
//               >
//                 Tailored talent for every core sector
//               </motion.h2>
//             </div>
//             <div className="lg:col-span-5">
//               <motion.p variants={reveal} className="text-base leading-relaxed text-slate-600 sm:text-lg">
//                 A dedicated recruiter with direct industry background handles every request — pre-tested,
//                 certified personnel, delivered ready for deployment.
//               </motion.p>
//             </div>
//           </motion.div>

//           {/* Directory + panel */}
//           <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-stretch">
//             <motion.div
//               role="tablist"
//               aria-label="Industries served"
//               aria-orientation="vertical"
//               onKeyDown={handleKeyDown}
//               variants={stagger(0.05)}
//               initial="hidden"
//               whileInView="visible"
//               viewport={VIEW_CONFIG}
//               className="lg:col-span-5 flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible"
//             >
//               {INDUSTRIES.map((ind, index) => {
//                 const Icon = ind.icon;
//                 const isActive = index === activeTab;
//                 const tabId = `${idPrefix}-tab-${index}`;
//                 const panelId = `${idPrefix}-panel-${index}`;

//                 return (
//                   <motion.button
//                     key={ind.id}
//                     ref={(el) => (tabRefs.current[index] = el)}
//                     variants={reveal}
//                     type="button"
//                     role="tab"
//                     id={tabId}
//                     aria-selected={isActive}
//                     aria-controls={panelId}
//                     tabIndex={isActive ? 0 : -1}
//                     onClick={() => setActiveTab(index)}
//                     className="group relative flex flex-shrink-0 items-center gap-4 border-b px-1 py-4 text-left transition-colors duration-200 lg:w-full"
//                     style={{ borderColor: isActive ? BRAND.navy : "rgba(13,42,86,0.1)" }}
//                   >
//                     <Icon
//                       size={18}
//                       strokeWidth={1.6}
//                       className="flex-shrink-0 transition-colors duration-200"
//                       style={{ color: isActive ? BRAND.gold : "#94a3b8" }}
//                     />
//                     <span
//                       className="text-[15px] font-medium transition-colors duration-200 sm:text-base"
//                       style={{ color: isActive ? BRAND.navy : "#5b6472" }}
//                     >
//                       {ind.title}
//                     </span>
//                     {isActive && (
//                       <ArrowUpRight size={16} className="ml-auto hidden lg:block" style={{ color: BRAND.gold }} />
//                     )}
//                   </motion.button>
//                 );
//               })}
//             </motion.div>

//             <motion.div
//               variants={reveal}
//               initial="hidden"
//               whileInView="visible"
//               viewport={VIEW_CONFIG}
//               className="lg:col-span-7 flex min-h-[460px] flex-col"
//             >
//               <SectorPanel
//                 sector={currentSector}
//                 panelId={`${idPrefix}-panel-${activeTab}`}
//                 tabId={`${idPrefix}-tab-${activeTab}`}
//                 onHire={handleHireAction}
//               />
//             </motion.div>
//           </div>

//           {/* Closing line */}
//           <motion.div
//             variants={reveal}
//             initial="hidden"
//             whileInView="visible"
//             viewport={VIEW_CONFIG}
//             className="mt-14 flex flex-col gap-6 border-t pt-10 sm:flex-row sm:items-center sm:justify-between"
//             style={{ borderColor: "rgba(13,42,86,0.12)" }}
//           >
//             <div>
//               <h3 className="text-lg font-semibold" style={{ color: BRAND.navy }}>
//                 Need a role outside these sectors?
//               </h3>
//               <p className="mt-1 text-[15px] text-slate-600">
//                 Our sourcing network can configure custom recruitment for roles not listed here.
//               </p>
//             </div>

//             <div className="flex flex-col gap-3 sm:flex-row sm:flex-shrink-0">
//               <button
//                 type="button"
//                 onClick={() => navigate("/contact")}
//                 className="inline-flex items-center justify-center rounded-sm px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#0a234a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
//                 style={{ backgroundColor: BRAND.navy, outlineColor: BRAND.navy }}
//               >
//                 Contact our team
//               </button>
//               <button
//                 type="button"
//                 onClick={() => navigate("/quote")}
//                 className="inline-flex items-center justify-center rounded-sm border px-6 py-3.5 text-sm font-semibold transition-colors duration-200 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
//                 style={{ borderColor: "rgba(13,42,86,0.25)", color: BRAND.navy }}
//               >
//                 Request a proposal
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }

import { useRef, useState, useId } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  HardHat,
  Hotel,
  Stethoscope,
  ShieldCheck,
  Truck,
  ShoppingBag,
  Home,
  Wrench,
  Check,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

/* ─────────────────────────────────────────────────────────
   Design tokens
   A staffing brief calls for a palette that reads as
   established and credit-worthy rather than "startup" — deep
   navy for institutional trust, a single restrained gold for
   distinction, and a warm off-white rather than clinical grey.
───────────────────────────────────────────────────────── */
const BRAND = {
  navy: "#0d2a56",
  navyDeep: "#081a38",
  royal: "#1d4fa0",
  gold: "#b3852c",
  goldSoft: "#d9b571",
  paper: "#f7f5f0",
  ink: "#1c2430",
};

const EASE = [0.22, 1, 0.36, 1];
const VIEW_CONFIG = { once: true, margin: "-80px" };

const reveal = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const stagger = (staggerChildren = 0.08) => ({
  hidden: {},
  visible: { transition: { staggerChildren } },
});

/* ─── Industry data ─── */
const INDUSTRIES = [
  {
    id: "construction",
    icon: HardHat,
    title: "Construction & Infrastructure",
    sub: "Qualified civil engineers, trade-certified specialists, and skilled labor for large-scale enterprise projects.",
    roles: ["Civil Engineers", "Steel Fixers", "Masons", "Certified Electricians"],
  },
  {
    id: "hospitality",
    icon: Hotel,
    title: "Hospitality & Leisure",
    sub: "Vetted service talent for luxury hotels, fine dining establishments, and international resort chains.",
    roles: ["Hospitality Managers", "Executive Chefs", "Front Desk Ops", "Housekeeping Leads"],
  },
  {
    id: "healthcare",
    icon: Stethoscope,
    title: "Healthcare & Life Sciences",
    sub: "Credentialed medical professionals and allied healthcare practitioners compliant with global standards.",
    roles: ["Registered Nurses", "Lab Technicians", "Physiotherapists", "Clinical Caregivers"],
  },
  {
    id: "security",
    icon: ShieldCheck,
    title: "Facility & Security Services",
    sub: "Licensed security units and facility management personnel trained for rapid operational deployment.",
    roles: ["Security Officers", "CCTV Technicians", "Facility Supervisors", "Safety Personnel"],
  },
  {
    id: "logistics",
    icon: Truck,
    title: "Logistics & Supply Chain",
    sub: "End-to-end workforce solutions for distribution centers, fleet management, and port facilities.",
    roles: ["Warehouse Managers", "Forklift Operators", "Heavy Drivers", "Inventory Clerks"],
  },
  {
    id: "retail",
    icon: ShoppingBag,
    title: "Retail & Consumer Experience",
    sub: "Multilingual, customer-centric retail staff for high-end outlets, boutiques, and regional chains.",
    roles: ["Sales Associates", "Store Managers", "Cashiers", "Visual Merchandisers"],
  },
  {
    id: "domestic",
    icon: Home,
    title: "Private Household & Estates",
    sub: "Thoroughly background-checked estate personnel, domestic managers, and specialized care providers.",
    roles: ["Estate Managers", "Private Nurses", "Personal Drivers", "Executive Chefs"],
  },
  {
    id: "mep",
    icon: Wrench,
    title: "Technical Services & MEP",
    sub: "Certified mechanical, electrical, and plumbing technicians for complex industrial maintenance.",
    roles: ["HVAC Specialists", "Certified Welders", "MEP Supervisors", "Machinery Operators"],
  },
];

/* ─── Quiet background texture — one restrained device, not decoration piled on ─── */
function FieldTexture() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
      aria-hidden="true"
    >
      <defs>
        <pattern id="industries-dots" width="26" height="26" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.4" fill={BRAND.navy} fillOpacity="0.08" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#industries-dots)" />
    </svg>
  );
}

/* ─── Detail panel ─── */
function SectorPanel({ sector, panelId, tabId, onHire }) {
  const Icon = sector.icon;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      className="relative flex h-full flex-col justify-between overflow-hidden rounded-sm p-6 sm:p-9 lg:p-10 xl:p-12 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
      style={{ backgroundColor: BRAND.navyDeep }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${BRAND.goldSoft}66, transparent)` }}
        aria-hidden="true"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={sector.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="relative z-10 flex flex-1 flex-col justify-between"
        >
          <div>
            <span
              className="flex h-10 w-10 xl:h-11 xl:w-11 items-center justify-center rounded-sm border"
              style={{ borderColor: "rgba(217,181,113,0.35)", color: BRAND.goldSoft }}
            >
              <Icon size={20} strokeWidth={1.6} />
            </span>

            <h3
              className="mt-5 lg:mt-6 text-[1.6rem] leading-tight text-white sm:text-[1.9rem] lg:text-[2.05rem] xl:text-[2.3rem]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {sector.title}
            </h3>
            <p className="mt-3 lg:mt-4 max-w-lg xl:max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base xl:text-[17px]">
              {sector.sub}
            </p>

            <div className="mt-6 lg:mt-7 xl:mt-8 border-t border-white/10 pt-5 lg:pt-6">
              <p className="text-[13px] xl:text-[14px] text-slate-400">Roles we place most often</p>
              <ul className="mt-3 lg:mt-4 grid gap-x-8 gap-y-2.5 lg:gap-y-3 sm:grid-cols-2">
                {sector.roles.map((role) => (
                  <li key={role} className="flex items-start gap-2.5 text-[15px] xl:text-[16px] text-slate-100">
                    <Check size={14} strokeWidth={2.5} className="mt-[4px] flex-shrink-0" style={{ color: BRAND.goldSoft }} />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 lg:mt-8 pt-1">
            <button
              type="button"
              onClick={() => onHire(sector)}
              className="group inline-flex items-center gap-2.5 border-b pb-1 text-[15px] xl:text-[16px] font-medium text-white transition-colors duration-200 hover:text-amber-200 focus-visible:outline-none"
              style={{ borderColor: "rgba(217,181,113,0.5)" }}
            >
              Request {sector.title.split(" & ")[0]} staff
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" style={{ color: BRAND.goldSoft }} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ════════════════════════════════════════════════════════
   Industries section
════════════════════════════════════════════════════════ */
export default function Industries({ onHire }) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef([]);
  const idPrefix = useId();

  const currentSector = INDUSTRIES[activeTab];

  const handleHireAction = (sector) => {
    if (onHire) onHire(sector);
    else navigate("/contact", { state: { sector: sector.title } });
  };

  const handleKeyDown = (e) => {
    const total = INDUSTRIES.length;
    let next = null;
    switch (e.key) {
      case "ArrowDown":
      case "ArrowRight":
        next = (activeTab + 1) % total;
        break;
      case "ArrowUp":
      case "ArrowLeft":
        next = (activeTab - 1 + total) % total;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = total - 1;
        break;
      default:
        return;
    }
    e.preventDefault();
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        className="relative overflow-hidden py-12 sm:py-16 lg:py-16 xl:py-20"
        style={{ backgroundColor: BRAND.paper }}
      >
        <FieldTexture />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 xl:px-10">
          {/* Header */}
          <motion.div
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEW_CONFIG}
            className="grid gap-4 border-b pb-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-9 xl:pb-10"
            style={{ borderColor: "rgba(13,42,86,0.12)" }}
          >
            <div className="lg:col-span-7">
              <motion.h2
                variants={reveal}
                className="text-[1.9rem] leading-[1.12] sm:text-[2.3rem] lg:text-[2.5rem] xl:text-[2.9rem]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif", color: BRAND.navy }}
              >
                Tailored talent for every core sector
              </motion.h2>
            </div>
            <div className="lg:col-span-5">
              <motion.p variants={reveal} className="text-[15px] leading-relaxed text-slate-600 sm:text-base xl:text-[17px]">
                A dedicated recruiter with direct industry background handles every request — pre-tested,
                certified personnel, delivered ready for deployment.
              </motion.p>
            </div>
          </motion.div>

          {/* Directory + panel */}
          <div className="mt-8 grid gap-6 lg:mt-9 lg:grid-cols-12 lg:gap-8 xl:mt-10 xl:gap-10 lg:items-stretch">
            <motion.div
              role="tablist"
              aria-label="Industries served"
              aria-orientation="vertical"
              onKeyDown={handleKeyDown}
              variants={stagger(0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEW_CONFIG}
              className="lg:col-span-5 flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
            >
              {INDUSTRIES.map((ind, index) => {
                const Icon = ind.icon;
                const isActive = index === activeTab;
                const tabId = `${idPrefix}-tab-${index}`;
                const panelId = `${idPrefix}-panel-${index}`;

                return (
                  <motion.button
                    key={ind.id}
                    ref={(el) => (tabRefs.current[index] = el)}
                    variants={reveal}
                    type="button"
                    role="tab"
                    id={tabId}
                    aria-selected={isActive}
                    aria-controls={panelId}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveTab(index)}
                    className="group relative flex flex-shrink-0 items-center gap-3.5 xl:gap-4 border-b px-1 py-3.5 lg:py-3 xl:py-3.5 text-left transition-colors duration-200 lg:w-full"
                    style={{ borderColor: isActive ? BRAND.navy : "rgba(13,42,86,0.1)" }}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.6}
                      className="flex-shrink-0 transition-colors duration-200"
                      style={{ color: isActive ? BRAND.gold : "#94a3b8" }}
                    />
                    <span
                      className="text-[15px] font-medium transition-colors duration-200 sm:text-base xl:text-[17px]"
                      style={{ color: isActive ? BRAND.navy : "#5b6472" }}
                    >
                      {ind.title}
                    </span>
                    {isActive && (
                      <ArrowUpRight size={16} className="ml-auto hidden lg:block" style={{ color: BRAND.gold }} />
                    )}
                  </motion.button>
                );
              })}
            </motion.div>

            <motion.div
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={VIEW_CONFIG}
              className="lg:col-span-7 flex min-h-[400px] lg:min-h-[420px] flex-col"
            >
              <SectorPanel
                sector={currentSector}
                panelId={`${idPrefix}-panel-${activeTab}`}
                tabId={`${idPrefix}-tab-${activeTab}`}
                onHire={handleHireAction}
              />
            </motion.div>
          </div>

          {/* Closing line */}
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={VIEW_CONFIG}
            className="mt-10 lg:mt-12 flex flex-col gap-5 border-t pt-7 lg:pt-8 sm:flex-row sm:items-center sm:justify-between"
            style={{ borderColor: "rgba(13,42,86,0.12)" }}
          >
            <div>
              <h3 className="text-lg xl:text-xl font-semibold" style={{ color: BRAND.navy }}>
                Need a role outside these sectors?
              </h3>
              <p className="mt-1 text-[15px] xl:text-[16px] text-slate-600">
                Our sourcing network can configure custom recruitment for roles not listed here.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-shrink-0">
              <button
                type="button"
                onClick={() => navigate("/contact")}
                className="inline-flex items-center justify-center rounded-sm px-6 py-3 xl:px-7 xl:py-3.5 text-sm xl:text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#0a234a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ backgroundColor: BRAND.navy, outlineColor: BRAND.navy }}
              >
                Contact our team
              </button>
              <button
                type="button"
                onClick={() => navigate("/quote")}
                className="inline-flex items-center justify-center rounded-sm border px-6 py-3 xl:px-7 xl:py-3.5 text-sm xl:text-[15px] font-semibold transition-colors duration-200 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ borderColor: "rgba(13,42,86,0.25)", color: BRAND.navy }}
              >
                Request a proposal
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
}