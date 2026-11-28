// // import { useState } from "react";
// // import { motion } from "framer-motion";
// // import {
// //   Globe, MapPin, CheckCircle, ArrowRight,
// //   Phone, ChevronRight, Zap, Shield, Users, Building2, CalendarDays, ArrowUpRight
// // } from "lucide-react";
// // import { useNavigate } from "react-router-dom";

// // // ── Data ──────────────────────────────────────────────────────────
// // const STATS = [
// //   { icon: Globe,        value: "28+",   label: "Countries",           accent: "#154895" },
// //   { icon: Users,        value: "50K+",  label: "Candidates Assessed", accent: "#c9a227" },
// //   { icon: CalendarDays, value: "100+",  label: "Campaigns Run",       accent: "#10b981" },
// //   { icon: Building2,    value: "25–30", label: "Days to Deploy",      accent: "#f59e0b" },
// // ];

// // const REGIONS = [
// //   {
// //     id: "asia",
// //     flag: "🌏",
// //     label: "Asia",
// //     workers: "35,000+",
// //     dotColor: "#154895",
// //     tag: "Largest Pool",
// //     desc: "Our largest talent pool. Skilled, semi-skilled, and domestic workers across every trade.",
// //     countries: ["India", "Pakistan", "Nepal", "Bangladesh", "Philippines", "Sri Lanka", "Maldives"],
// //   },
// //   {
// //     id: "africa",
// //     flag: "🌍",
// //     label: "Africa",
// //     workers: "12,000+",
// //     dotColor: "#b45309",
// //     tag: "Fast Growing",
// //     desc: "Fast-growing sourcing hub for construction, security, and hospitality sectors.",
// //     countries: ["Ghana", "Kenya", "Nigeria", "Tanzania", "Morocco", "Algeria"],
// //   },
// //   {
// //     id: "europe",
// //     flag: "🌐",
// //     label: "Europe & Middle East",
// //     workers: "3,000+",
// //     dotColor: "#0891b2",
// //     tag: "Specialist Trades",
// //     desc: "Specialized professionals and skilled trades for projects requiring European standards.",
// //     countries: ["UK", "Ukraine", "Romania", "Cyprus", "Lebanon", "Armenia", "Moldova", "Russia"],
// //   },
// // ];

// // const WHY_POINTS = [
// //   { icon: Zap,         title: "Quality Screening",           body: "Pre-qualified candidates before you see a single profile." },
// //   { icon: Shield,      title: "Local Law Compliance",        body: "Every country's labor regulations handled by in-country experts." },
// //   { icon: Users,       title: "On-Site Campaigns",           body: "500–5,000+ candidates screened per campaign. Face-to-face, real assessments." },
// //   { icon: ArrowRight,  title: "Fast-Track Deployment",       body: "25–30 days from interview to arrival in Kuwait." },
// //   { icon: CheckCircle, title: "Zero Exploitation Guarantee", body: "Ethical, documented, Ministry of Labor approved process every time." },
// // ];

// // const CONTINENT_PATHS = [
// //   { id: "asia",     d: "M520 100 L620 90 L680 110 L720 140 L700 190 L660 210 L620 230 L580 220 L540 200 L510 180 L490 150 L500 120 Z" },
// //   { id: "africa",   d: "M410 200 L450 190 L480 210 L490 270 L470 320 L440 340 L410 330 L385 300 L380 250 L390 220 Z" },
// //   { id: "europe",   d: "M340 80 L410 75 L430 100 L420 140 L390 160 L360 155 L330 135 L320 110 Z" },
// //   { id: "americas", d: "M160 100 L220 90 L240 140 L230 200 L210 240 L185 260 L160 240 L140 190 L130 140 Z", inactive: true },
// //   { id: "oceania",  d: "M640 290 L690 280 L710 310 L690 335 L655 335 L635 315 Z", inactive: true },
// // ];

// // const SOURCE_DOTS = [
// //   { cx: 580, cy: 175, label: "India",       region: "asia" },
// //   { cx: 553, cy: 155, label: "Pakistan",    region: "asia" },
// //   { cx: 575, cy: 150, label: "Nepal",       region: "asia" },
// //   { cx: 577, cy: 163, label: "Bangladesh",  region: "asia" },
// //   { cx: 655, cy: 202, label: "Philippines", region: "asia" },
// //   { cx: 560, cy: 196, label: "Sri Lanka",   region: "asia" },
// //   { cx: 430, cy: 228, label: "Ghana",       region: "africa" },
// //   { cx: 456, cy: 256, label: "Kenya",       region: "africa" },
// //   { cx: 440, cy: 207, label: "Nigeria",     region: "africa" },
// //   { cx: 418, cy: 196, label: "Morocco",     region: "africa" },
// //   { cx: 385, cy: 95,  label: "UK",          region: "europe" },
// //   { cx: 402, cy: 88,  label: "Ukraine",     region: "europe" },
// //   { cx: 415, cy: 98,  label: "Romania",     region: "europe" },
// //   { cx: 462, cy: 140, label: "Lebanon",     region: "europe" },
// //   { cx: 472, cy: 155, label: "Armenia",     region: "europe" },
// // ];

// // const DESTINATION = { cx: 488, cy: 148 };

// // // ── Stat Chip ──────────────────────────────────────────────────────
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

// // // ── World Map SVG ─────────────────────────────────────────────────
// // function WorldMap({ active, setActive }) {
// //   return (
// //     <svg viewBox="0 50 840 320" className="w-full" style={{ maxHeight: 300 }} xmlns="http://www.w3.org/2000/svg">
// //       {CONTINENT_PATHS.map(c => {
// //         const reg = REGIONS.find(r => r.id === c.id);
// //         const isActive = active === c.id;
// //         return (
// //           <path
// //             key={c.id}
// //             d={c.d}
// //             fill={isActive && reg ? `${reg.dotColor}18` : c.inactive ? "#e8eef8" : "#dce8f7"}
// //             stroke={isActive && reg ? reg.dotColor : "rgba(21,72,149,0.18)"}
// //             strokeWidth={isActive ? 2 : 1}
// //             style={{ cursor: c.inactive ? "default" : "pointer", transition: "all 0.3s" }}
// //             onClick={() => !c.inactive && setActive(active === c.id ? null : c.id)}
// //           />
// //         );
// //       })}
// //       {SOURCE_DOTS.map((d, i) => {
// //         const reg = REGIONS.find(r => r.id === d.region);
// //         const isActive = active === d.region;
// //         return (
// //           <line
// //             key={`l${i}`}
// //             x1={d.cx} y1={d.cy} x2={DESTINATION.cx} y2={DESTINATION.cy}
// //             stroke={reg ? reg.dotColor : "#154895"}
// //             strokeWidth={isActive ? 1.5 : 0.6}
// //             strokeDasharray="4 4"
// //             opacity={active === null ? 0.22 : isActive ? 0.8 : 0.06}
// //             style={{ transition: "all 0.4s" }}
// //           />
// //         );
// //       })}
// //       {SOURCE_DOTS.map((d, i) => {
// //         const reg = REGIONS.find(r => r.id === d.region);
// //         const isActive = active === d.region;
// //         return (
// //           <g key={`d${i}`} style={{ cursor: "pointer" }}
// //             onClick={() => setActive(active === d.region ? null : d.region)}>
// //             <circle cx={d.cx} cy={d.cy} r={isActive ? 5 : 3}
// //               fill={reg ? reg.dotColor : "#154895"}
// //               opacity={active === null ? 0.55 : isActive ? 1 : 0.18}
// //               style={{ transition: "all 0.3s" }}
// //             />
// //             {isActive && (
// //               <text x={d.cx + 7} y={d.cy + 4} fill="#1e293b" fontSize="7" fontFamily="sans-serif" fontWeight="600">
// //                 {d.label}
// //               </text>
// //             )}
// //           </g>
// //         );
// //       })}
// //       <circle cx={DESTINATION.cx} cy={DESTINATION.cy} r={11} fill="none" stroke="#154895" strokeWidth={1.5} opacity={0.3} />
// //       <circle cx={DESTINATION.cx} cy={DESTINATION.cy} r={6} fill="#154895" />
// //       <text x={DESTINATION.cx + 12} y={DESTINATION.cy - 8} fill="#154895" fontSize="9" fontFamily="sans-serif" fontWeight="700">Kuwait ★</text>
// //       <circle cx={DESTINATION.cx} cy={DESTINATION.cy} r={6} fill="none" stroke="#c9a227" strokeWidth={1.5}>
// //         <animate attributeName="r" from="8" to="22" dur="2.2s" repeatCount="indefinite" />
// //         <animate attributeName="opacity" from="0.45" to="0" dur="2.2s" repeatCount="indefinite" />
// //       </circle>
// //     </svg>
// //   );
// // }

// // // ── Region Card ───────────────────────────────────────────────────
// // function RegionCard({ region, index, active, setActive }) {
// //   const isActive = active === region.id;
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 32 }}
// //       whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true, margin: "-40px" }}
// //       transition={{ delay: index * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //       whileHover={{ y: -5, transition: { duration: 0.22 } }}
// //       onClick={() => setActive(isActive ? null : region.id)}
// //       className="group relative flex flex-col rounded-[22px] border overflow-hidden cursor-pointer transition-all duration-300"
// //       style={{
// //         background: "rgba(255,255,255,0.88)",
// //         borderColor: isActive ? `${region.dotColor}40` : "rgba(21,72,149,0.08)",
// //         backdropFilter: "blur(10px)",
// //         boxShadow: isActive ? `0 16px 48px ${region.dotColor}18` : "none",
// //       }}
// //       onMouseEnter={e => {
// //         if (!isActive) {
// //           e.currentTarget.style.borderColor = `${region.dotColor}30`;
// //           e.currentTarget.style.boxShadow = `0 16px 48px ${region.dotColor}12`;
// //         }
// //       }}
// //       onMouseLeave={e => {
// //         if (!isActive) {
// //           e.currentTarget.style.borderColor = "rgba(21,72,149,0.08)";
// //           e.currentTarget.style.boxShadow = "none";
// //         }
// //       }}
// //     >
// //       <div
// //         className="h-[3px] w-full origin-left transition-transform duration-300"
// //         style={{
// //           background: `linear-gradient(90deg, ${region.dotColor}, ${region.dotColor}55)`,
// //           transform: isActive ? "scaleX(1)" : "scaleX(0)",
// //         }}
// //       />

// //       <div className="flex flex-col gap-4 p-7 flex-1">
// //         <div className="flex items-start justify-between gap-2">
// //           <div
// //             className="w-12 h-12 rounded-[13px] flex items-center justify-center flex-shrink-0 text-2xl transition-transform duration-300 group-hover:scale-110"
// //             style={{ background: `${region.dotColor}10` }}
// //           >
// //             {region.flag}
// //           </div>
// //           <span
// //             className="text-[10px] font-bold uppercase tracking-widest px-3 py-[5px] rounded-full flex-shrink-0"
// //             style={{
// //               background: `${region.dotColor}0e`,
// //               color: region.dotColor,
// //               border: `1px solid ${region.dotColor}22`,
// //             }}
// //           >
// //             {region.tag}
// //           </span>
// //         </div>

// //         <div>
// //           <h3
// //             className="font-bold text-[16px] mb-[6px] leading-snug transition-colors duration-200 group-hover:text-[#154895]"
// //             style={{ color: "#1e293b" }}
// //           >
// //             {region.label}
// //           </h3>
// //           <p className="text-[12.5px] leading-relaxed" style={{ color: "#64748b" }}>
// //             {region.desc}
// //           </p>
// //         </div>

// //         <div
// //           className="inline-flex items-center gap-2 self-start rounded-full px-4 py-2"
// //           style={{ background: `${region.dotColor}08`, border: `1px solid ${region.dotColor}18` }}
// //         >
// //           <Users size={12} color={region.dotColor} strokeWidth={2} />
// //           <span
// //             className="text-[11px] font-bold"
// //             style={{ color: region.dotColor, fontFamily: "'Playfair Display', Georgia, serif" }}
// //           >
// //             {region.workers}
// //           </span>
// //           <span className="text-[11px]" style={{ color: "#94a3b8" }}>candidates</span>
// //         </div>

// //         <div className="flex flex-wrap gap-[6px] mt-auto">
// //           {region.countries.slice(0, 5).map(c => (
// //             <span
// //               key={c}
// //               className="text-[10.5px] font-semibold px-3 py-[5px] rounded-full uppercase tracking-wide"
// //               style={{
// //                 background: "rgba(21,72,149,0.05)",
// //                 color: "#475569",
// //                 border: "1px solid rgba(21,72,149,0.08)",
// //               }}
// //             >
// //               {c}
// //             </span>
// //           ))}
// //           {region.countries.length > 5 && (
// //             <span className="text-[10.5px] font-bold px-2 py-[5px] rounded-full"
// //               style={{ color: region.dotColor }}>
// //               +{region.countries.length - 5} more
// //             </span>
// //           )}
// //         </div>

// //         <motion.div
// //           className="inline-flex items-center gap-1.5 text-[12.5px] font-bold mt-2 self-start"
// //           style={{ color: region.dotColor }}
// //           whileHover={{ x: 3 }}
// //         >
// //           {isActive ? "Selected ✓" : "Explore Region"}
// //           <ArrowUpRight size={13} />
// //         </motion.div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // // ── Section ───────────────────────────────────────────────────────
// // export default function GlobalNetwork() {
// //   const [active, setActive] = useState(null);
// //   const activeRegion = REGIONS.find(r => r.id === active);

// // const navigate = useNavigate();

// //   return (
// //     <section
// //       className="relative py-16 overflow-hidden"
// //       style={{ background: "linear-gradient(160deg, #f4f8ff 0%, #fafbff 60%, #f0f4fc 100%)" }}
// //     >
// //       <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //         <div className="absolute rounded-full" style={{
// //           width: 800, height: 400, top: "5%", right: "-15%",
// //           background: "radial-gradient(ellipse, rgba(21,72,149,0.06) 0%, transparent 70%)",
// //           filter: "blur(80px)",
// //         }} />
// //         <div className="absolute rounded-full" style={{
// //           width: 500, height: 500, bottom: "0%", left: "-10%",
// //           background: "radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 70%)",
// //           filter: "blur(60px)",
// //         }} />
// //         <div className="absolute inset-0 opacity-[0.022]" style={{
// //           backgroundImage: "radial-gradient(circle, #154895 1px, transparent 1px)",
// //           backgroundSize: "38px 38px",
// //         }} />
// //       </div>

// //       <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12" style={{ zIndex: 2 }}>

// //         <div className="max-w-[640px] mb-14">
// //           <motion.div
// //             initial={{ opacity: 0, y: 12 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 0.5 }}
// //             className="inline-flex items-center gap-2 mb-5 rounded-full px-4 py-[7px] border text-[12px] font-bold uppercase tracking-widest"
// //             style={{ background: "rgba(21,72,149,0.06)", borderColor: "rgba(21,72,149,0.14)", color: "#154895" }}
// //           >
// //             <span
// //               className="w-[6px] h-[6px] rounded-full flex-shrink-0"
// //               style={{ background: "#c9a227", animation: "pulse-dot 2s ease-in-out infinite" }}
// //             />
// //             Global Presence
// //           </motion.div>

// //           <motion.h2
// //             initial={{ opacity: 0, y: 20 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
// //             className="font-black text-gray-900 leading-[1.1] tracking-tight mb-4"
// //             style={{ fontSize: "clamp(28px, 4vw, 44px)", fontFamily: "'Playfair Display', Georgia, serif" }}
// //           >
// //             Talent From{" "}
// //             <span className="relative inline-block" style={{ color: "#154895" }}>
// //               Across the World
// //               <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 300 10" fill="none" style={{ height: 10 }}>
// //                 <motion.path
// //                   d="M2 7 Q45 2 80 7 Q115 12 155 5 Q195 0 230 6 Q260 11 298 5"
// //                   stroke="#c9a227" strokeWidth="2.5" strokeLinecap="round" fill="none"
// //                   initial={{ pathLength: 0 }}
// //                   whileInView={{ pathLength: 1 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: 0.6, duration: 0.9, ease: "easeOut" }}
// //                 />
// //               </svg>
// //             </span>
// //             ,{" "}Delivered to Kuwait
// //           </motion.h2>

// //           <motion.p
// //             initial={{ opacity: 0, y: 14 }}
// //             whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }}
// //             transition={{ delay: 0.15, duration: 0.55 }}
// //             className="text-[15.5px] leading-relaxed"
// //             style={{ color: "#64748b" }}
// //           >
// //             28+ countries. 50,000+ assessed candidates. Dedicated local partners ensuring
// //             quality screening, compliance, and seamless coordination — every deployment.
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
// //           {STATS.map((s, i) => <StatChip key={s.label} {...s} index={i} />)}
// //         </motion.div>

// //         <motion.div
// //           initial={{ opacity: 0, y: 24 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
// //           className="rounded-[22px] border overflow-hidden mb-12"
// //           style={{
// //             background: "rgba(255,255,255,0.9)",
// //             borderColor: "rgba(21,72,149,0.1)",
// //             backdropFilter: "blur(16px)",
// //             boxShadow: "0 4px 24px rgba(21,72,149,0.07)",
// //           }}
// //         >
// //           <div className="flex flex-wrap items-center justify-between gap-3 px-7 py-4 border-b"
// //             style={{ borderColor: "rgba(21,72,149,0.08)" }}>
// //             <div className="flex items-center gap-3">
// //               <div className="w-7 h-7 rounded-[8px] flex items-center justify-center"
// //                 style={{ background: "rgba(21,72,149,0.08)" }}>
// //                 <Globe size={14} color="#154895" strokeWidth={1.8} />
// //               </div>
// //               <span className="text-[12px] font-bold uppercase tracking-widest" style={{ color: "#64748b" }}>
// //                 Click a region to explore source countries
// //               </span>
// //             </div>
// //             <div className="flex items-center gap-2 flex-wrap">
// //               {REGIONS.map(r => (
// //                 <button
// //                   key={r.id}
// //                   onClick={() => setActive(active === r.id ? null : r.id)}
// //                   className="inline-flex items-center gap-1.5 text-[11px] font-bold px-4 py-[6px] rounded-full border transition-all duration-200"
// //                   style={active === r.id
// //                     ? { background: `${r.dotColor}12`, borderColor: `${r.dotColor}40`, color: r.dotColor }
// //                     : { background: "transparent", borderColor: "rgba(21,72,149,0.12)", color: "#64748b" }}
// //                 >
// //                   <span>{r.flag}</span> {r.label}
// //                 </button>
// //               ))}
// //               {active && (
// //                 <button
// //                   onClick={() => setActive(null)}
// //                   className="text-[11px] font-semibold px-3 py-[6px] rounded-full border transition-all"
// //                   style={{ borderColor: "rgba(21,72,149,0.1)", color: "#94a3b8" }}
// //                 >
// //                   Clear ×
// //                 </button>
// //               )}
// //             </div>
// //           </div>

// //           <div className="px-6 py-4" style={{ background: "#f8faff" }}>
// //             <WorldMap active={active} setActive={setActive} />
// //           </div>

// //           <div className="min-h-[96px] px-7 py-5 border-t" style={{ borderColor: "rgba(21,72,149,0.08)" }}>
// //             {activeRegion ? (
// //               <motion.div
// //                 key={activeRegion.id}
// //                 initial={{ opacity: 0, x: -10 }}
// //                 animate={{ opacity: 1, x: 0 }}
// //                 transition={{ duration: 0.3 }}
// //                 className="flex flex-wrap gap-8"
// //               >
// //                 <div className="flex-1" style={{ minWidth: 220 }}>
// //                   <div className="flex flex-wrap items-center gap-3 mb-2">
// //                     <span className="text-xl">{activeRegion.flag}</span>
// //                     <span className="font-black text-[16px]"
// //                       style={{ color: "#1e293b", fontFamily: "'Playfair Display', Georgia, serif" }}>
// //                       {activeRegion.label}
// //                     </span>
// //                     <span className="text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest"
// //                       style={{
// //                         background: `${activeRegion.dotColor}0e`,
// //                         color: activeRegion.dotColor,
// //                         border: `1px solid ${activeRegion.dotColor}22`,
// //                       }}>
// //                       {activeRegion.workers} candidates
// //                     </span>
// //                   </div>
// //                   <p className="text-[12.5px] leading-relaxed" style={{ color: "#64748b" }}>{activeRegion.desc}</p>
// //                 </div>
// //                 <div className="flex-1" style={{ minWidth: 260 }}>
// //                   <p className="text-[11px] font-bold uppercase tracking-widest mb-3" style={{ color: "#94a3b8" }}>
// //                     Source Countries
// //                   </p>
// //                   <div className="flex flex-wrap gap-[6px]">
// //                     {activeRegion.countries.map(c => (
// //                       <span key={c}
// //                         className="text-[10.5px] font-semibold px-3 py-[5px] rounded-full uppercase tracking-wide"
// //                         style={{ background: "rgba(21,72,149,0.05)", color: "#475569", border: "1px solid rgba(21,72,149,0.08)" }}>
// //                         {c}
// //                       </span>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </motion.div>
// //             ) : (
// //               <p className="text-center text-[13px] py-3" style={{ color: "#cbd5e1" }}>
// //                 Select a region on the map to see sourcing details
// //               </p>
// //             )}
// //           </div>
// //         </motion.div>

// //         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
// //           {REGIONS.map((r, i) => (
// //             <RegionCard key={r.id} region={r} index={i} active={active} setActive={setActive} />
// //           ))}
// //         </div>

// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //           className="rounded-[22px] border mb-12 overflow-hidden"
// //           style={{
// //             background: "rgba(255,255,255,0.9)",
// //             borderColor: "rgba(21,72,149,0.1)",
// //             backdropFilter: "blur(16px)",
// //             boxShadow: "0 4px 24px rgba(21,72,149,0.07)",
// //           }}
// //         >
// //           <div className="grid md:grid-cols-2">
// //             <div className="p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r"
// //               style={{ borderColor: "rgba(21,72,149,0.08)" }}>
// //               <motion.div
// //                 initial={{ opacity: 0, x: -20 }}
// //                 whileInView={{ opacity: 1, x: 0 }}
// //                 viewport={{ once: true }}
// //                 transition={{ duration: 0.6 }}
// //               >
               
// //                 <p className="text-[12px] font-bold uppercase tracking-widest mb-3" style={{ color: "#154895" }}>
// //                   Why It Works
// //                 </p>
// //                 <h3
// //                   className="font-black leading-[1.15] mb-4"
// //                   style={{ fontSize: "clamp(22px, 2.8vw, 30px)", color: "#1e293b", fontFamily: "'Playfair Display', Georgia, serif" }}
// //                 >
// //                   Dedicated Partners{" "}
// //                   <span style={{ color: "#154895" }}>In Every Country</span>
// //                 </h3>
// //                 <p className="text-[13.5px] leading-relaxed mb-7" style={{ color: "#64748b" }}>
// //                   We don't source blindly. Each of our 28+ country partnerships means a team on
// //                   the ground — sourcing, vetting, and preparing candidates before they ever meet your hiring manager.
// //                 </p>
// //                 <motion.button
// //                   className="inline-flex items-center gap-2 text-[13px] font-bold px-6 py-3 rounded-[11px] text-white"
// //                   style={{ background: "#154895" }}
// //                   whileHover={{ opacity: 0.88 }}
// //                   whileTap={{ scale: 0.97 }}
// //                     onClick={() => navigate("/contact")}
// //                 >
// //                   Start a Campaign <ArrowRight size={14} />
// //                 </motion.button>
// //               </motion.div>
// //             </div>

// //             <div className="p-10">
// //               {WHY_POINTS.map((item, i) => (
// //                 <motion.div
// //                   key={i}
// //                   initial={{ opacity: 0, x: 14 }}
// //                   whileInView={{ opacity: 1, x: 0 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: i * 0.07, duration: 0.45 }}
// //                   className="flex gap-4 py-4"
// //                   style={{ borderBottom: i < WHY_POINTS.length - 1 ? "1px solid rgba(21,72,149,0.07)" : "none" }}
// //                 >
// //                   <div
// //                     className="w-8 h-8 rounded-[9px] flex items-center justify-center flex-shrink-0 mt-0.5"
// //                     style={{ background: "rgba(21,72,149,0.07)" }}
// //                   >
// //                     <item.icon size={14} color="#154895" strokeWidth={2} />
// //                   </div>
// //                   <div>
// //                     <p className="text-[13px] font-bold mb-[3px]" style={{ color: "#1e293b" }}>{item.title}</p>
// //                     <p className="text-[12px] leading-relaxed" style={{ color: "#64748b" }}>{item.body}</p>
// //                   </div>
// //                 </motion.div>
// //               ))}
// //             </div>
// //           </div>
// //         </motion.div>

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
// //           <div className="absolute inset-0 pointer-events-none"
// //             style={{ background: "radial-gradient(ellipse at 10% 90%, rgba(201,162,39,0.22) 0%, transparent 50%)" }} />

// //           <div className="relative z-10 flex items-center gap-5">
// //             <div
// //               className="w-12 h-12 rounded-[13px] flex items-center justify-center flex-shrink-0"
// //               style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.15)" }}
// //             >
// //               <MapPin size={20} color="rgba(255,255,255,0.85)" strokeWidth={1.8} />
// //             </div>
// //             <div>
// //               <p className="font-bold text-white text-[16px] leading-snug">
// //                 Ready to hire from anywhere in the world?
// //               </p>
// //               <p className="text-[13px] mt-[3px]" style={{ color: "rgba(255,255,255,0.55)" }}>
// //                 Our global network delivers in{" "}
// //                 <strong style={{ color: "rgba(255,255,255,0.85)" }}>25–30 days</strong> — we've done it 20,000+ times.
// //               </p>
// //             </div>
// //           </div>

// //           <div className="relative z-10 flex items-center gap-3 flex-shrink-0">
// //             <motion.a
// //               href="tel:+96550987778"
// //               className="inline-flex items-center gap-2 text-[13.5px] font-bold px-6 py-3 rounded-[11px] text-white border-2 transition-all duration-200"
// //               style={{ borderColor: "rgba(255,255,255,0.3)", background: "rgba(255,255,255,0.1)" }}
// //               whileHover={{ background: "rgba(255,255,255,0.2)", borderColor: "rgba(255,255,255,0.6)" }}
// //               whileTap={{ scale: 0.97 }}
// //             >
// //               <Phone size={14} /> +965 5098 7778
// //             </motion.a>
// //             <motion.a
// //               href="mailto:business@starhouserecruitment.com"
// //               className="inline-flex items-center gap-2 text-[13.5px] font-bold px-6 py-3 rounded-[11px] transition-all duration-200"
// //               style={{ background: "#ffffff", color: "#154895" }}
// //               whileHover={{ background: "#e8f0fd", scale: 1.02 }}
// //               whileTap={{ scale: 0.97 }}
// //             >
// //               Email Us <ChevronRight size={14} />
// //             </motion.a>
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

// import { useState } from "react";
// import { motion } from "framer-motion";
// import {
//   ComposableMap, ZoomableGroup, Geographies, Geography, Marker, Line,
// } from "react-simple-maps";
// import {
//   Globe, MapPin, CheckCircle, ArrowRight, Phone, ChevronRight,
//   Zap, Shield, Users, Building2, CalendarDays, Navigation,
//   ExternalLink
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// /* ================================================================
//    GLOBAL NETWORK — real maps
//    World map: react-simple-maps (real country shapes, real lat/long)
//    Kuwait: Google Maps embed (real, zoomable)
//    Install: npm i react-simple-maps   (React 19: add --legacy-peer-deps)
//    ================================================================ */

// const DESTINATION = {
//   street: "Street 171",
//   city: "Al Kuwayt",
//   country: "Kuwait",
//   coords: [47.98, 29.37], // [lng, lat] — used for the world-map pin
// };

// // Tip: for a pixel-exact pin, open your exact spot in Google Maps →
// // Share → Embed a map → copy the src="..." URL and paste it here instead.
// const KUWAIT_QUERY = `${DESTINATION.street}, ${DESTINATION.city}, ${DESTINATION.country}`;
// const KUWAIT_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(KUWAIT_QUERY)}&z=15&output=embed`;
// const KUWAIT_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(KUWAIT_QUERY)}`;

// const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// const STATS = [
//   { icon: Globe, value: "28+", label: "Countries", accent: "#4f8df7" },
//   { icon: Users, value: "50K+", label: "Candidates Assessed", accent: "#d8b24c" },
//   { icon: CalendarDays, value: "100+", label: "Campaigns Run", accent: "#39c58a" },
//   { icon: Building2, value: "25–30", label: "Days to Deploy", accent: "#f2a93b" },
// ];

// const REGIONS = [
//   {
//     id: "asia",
//     flag: "🌏",
//     label: "Asia",
//     workers: "35,000+",
//     dotColor: "#4f8df7",
//     tag: "Largest Pool",
//     desc: "Skilled, semi-skilled and domestic workers across a wide range of trades.",
//     countries: ["India", "Pakistan", "Nepal", "Bangladesh", "Philippines", "Sri Lanka", "Maldives"],
//   },
//   {
//     id: "africa",
//     flag: "🌍",
//     label: "Africa",
//     workers: "12,000+",
//     dotColor: "#d8a12d",
//     tag: "Fast Growing",
//     desc: "Growing sourcing hub for construction, security and hospitality sectors.",
//     countries: ["Ghana", "Kenya", "Nigeria", "Tanzania", "Morocco", "Algeria"],
//   },
//   {
//     id: "europe",
//     flag: "🌐",
//     label: "Europe & Middle East",
//     workers: "3,000+",
//     dotColor: "#39b7c9",
//     tag: "Specialist Trades",
//     desc: "Specialized professionals and skilled trades for demanding projects.",
//     countries: ["UK", "Ukraine", "Romania", "Cyprus", "Lebanon", "Armenia", "Moldova", "Russia"],
//   },
// ];

// const WHY_POINTS = [
//   { icon: Zap, title: "Quality Screening", body: "Pre-qualified candidates before you see a single profile." },
//   { icon: Shield, title: "Local Law Compliance", body: "Labor regulations handled by in-country experts." },
//   { icon: Users, title: "On-Site Campaigns", body: "Face-to-face screening and real candidate assessments." },
//   { icon: ArrowRight, title: "Fast-Track Deployment", body: "25–30 days from interview to arrival in Kuwait." },
//   { icon: CheckCircle, title: "Documented Process", body: "A transparent and structured recruitment workflow." },
// ];

// /* Real coordinates [lng, lat]. `mapName` = country name used in the map data. */
// const SOURCES = [
//   // Asia
//   { label: "India", mapName: "India", coords: [78.96, 20.59], region: "asia" },
//   { label: "Pakistan", mapName: "Pakistan", coords: [69.35, 30.38], region: "asia" },
//   { label: "Nepal", mapName: "Nepal", coords: [84.12, 28.39], region: "asia" },
//   { label: "Bangladesh", mapName: "Bangladesh", coords: [90.36, 23.68], region: "asia" },
//   { label: "Philippines", mapName: "Philippines", coords: [121.77, 12.88], region: "asia" },
//   { label: "Sri Lanka", mapName: "Sri Lanka", coords: [80.77, 7.87], region: "asia" },
//   { label: "Maldives", mapName: "Maldives", coords: [73.22, 3.2], region: "asia" },
//   // Africa
//   { label: "Ghana", mapName: "Ghana", coords: [-1.02, 7.95], region: "africa" },
//   { label: "Kenya", mapName: "Kenya", coords: [37.91, 0.02], region: "africa" },
//   { label: "Nigeria", mapName: "Nigeria", coords: [8.68, 9.08], region: "africa" },
//   { label: "Tanzania", mapName: "Tanzania", coords: [34.89, -6.37], region: "africa" },
//   { label: "Morocco", mapName: "Morocco", coords: [-7.09, 31.79], region: "africa" },
//   { label: "Algeria", mapName: "Algeria", coords: [2.63, 28.03], region: "africa" },
//   // Europe & Middle East
//   { label: "UK", mapName: "United Kingdom", coords: [-2.5, 54.0], region: "europe" },
//   { label: "Ukraine", mapName: "Ukraine", coords: [31.17, 48.38], region: "europe" },
//   { label: "Romania", mapName: "Romania", coords: [24.97, 45.94], region: "europe" },
//   { label: "Cyprus", mapName: "Cyprus", coords: [33.43, 35.13], region: "europe" },
//   { label: "Lebanon", mapName: "Lebanon", coords: [35.86, 33.85], region: "europe" },
//   { label: "Armenia", mapName: "Armenia", coords: [45.04, 40.07], region: "europe" },
//   { label: "Moldova", mapName: "Moldova", coords: [28.37, 47.41], region: "europe" },
//   { label: "Russia", mapName: "Russia", coords: [37.62, 55.75], region: "europe" },
// ];

// const COUNTRY_REGION = Object.fromEntries(SOURCES.map((s) => [s.mapName, s.region]));
// const REGION_COLORS = { asia: "#4f8df7", africa: "#d8a12d", europe: "#39b7c9" };

// function StatCard({ item, index }) {
//   const Icon = item.icon;

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 18 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ delay: index * 0.07, duration: 0.5 }}
//       className="flex items-center gap-4 px-5 py-5 border-r last:border-r-0"
//       style={{ borderColor: "rgba(255,255,255,0.09)" }}
//     >
//       <div
//         className="w-11 h-11 rounded-2xl flex items-center justify-center"
//         style={{ background: `${item.accent}18`, border: `1px solid ${item.accent}28` }}
//       >
//         <Icon size={19} color={item.accent} />
//       </div>
//       <div>
//         <div
//           className="text-[24px] font-black leading-none"
//           style={{ color: "#fff", fontFamily: "'Playfair Display', Georgia, serif" }}
//         >
//           {item.value}
//         </div>
//         <div className="text-[11px] mt-1 font-medium" style={{ color: "#91a4c2" }}>
//           {item.label}
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// /* ---------------------------------------------------------------
//    REAL world map — real country borders + real coordinates
// ---------------------------------------------------------------- */
// function WorldNetworkMap({ active, setActive }) {
//   return (
//     <div className="relative overflow-hidden rounded-[24px]" style={{ background: "#07172d" }}>
//       <ComposableMap
//         projection="geoEqualEarth"
//         projectionConfig={{ scale: 170 }}
//         style={{ width: "100%", height: "auto", minHeight: 360 }}
//       >
//         <ZoomableGroup center={[45, 22]} zoom={1.7} minZoom={1.7} maxZoom={1.7}>
//           <Geographies geography={GEO_URL}>
//             {({ geographies }) =>
//               geographies.map((geo) => {
//                 const rid = COUNTRY_REGION[geo.properties.name];
//                 const color = rid ? REGION_COLORS[rid] : null;
//                 const isActive = rid && active === rid;
//                 const fill = !rid
//                   ? "#122c4c"
//                   : active === null
//                   ? `${color}55`
//                   : isActive
//                   ? `${color}bb`
//                   : "#122c4c";

//                 return (
//                   <Geography
//                     key={geo.rsmKey}
//                     geography={geo}
//                     onClick={() => rid && setActive(isActive ? null : rid)}
//                     style={{
//                       default: { fill, stroke: "#31506f", strokeWidth: 0.4, outline: "none", transition: "fill .3s" },
//                       hover: { fill: rid ? `${color}99` : "#17365a", stroke: "#4a6b8f", strokeWidth: 0.5, outline: "none", cursor: rid ? "pointer" : "default" },
//                       pressed: { fill: rid ? `${color}cc` : "#122c4c", outline: "none" },
//                     }}
//                   />
//                 );
//               })
//             }
//           </Geographies>

//           {/* Routes to Kuwait */}
//           {SOURCES.map((s) => (
//             <Line
//               key={`route-${s.label}`}
//               from={s.coords}
//               to={DESTINATION.coords}
//               stroke={REGION_COLORS[s.region]}
//               strokeWidth={active === s.region ? 1.1 : 0.6}
//               strokeLinecap="round"
//               strokeDasharray="3 3"
//               style={{
//                 opacity: active === null ? 0.5 : active === s.region ? 1 : 0.08,
//                 transition: "opacity .3s",
//               }}
//             />
//           ))}

//           {/* Source pins */}
//           {SOURCES.map((s) => {
//             const selected = active === s.region;
//             return (
//               <Marker key={`pin-${s.label}`} coordinates={s.coords}>
//                 <g onClick={() => setActive(selected ? null : s.region)} style={{ cursor: "pointer" }}>
//                   <circle
//                     r={selected ? 3.2 : 2.2}
//                     fill={REGION_COLORS[s.region]}
//                     stroke="#07172d"
//                     strokeWidth={0.8}
//                     opacity={active === null || selected ? 1 : 0.25}
//                   />
//                   {selected && (
//                     <text
//                       y={-6}
//                       textAnchor="middle"
//                       fill="#dbeafe"
//                       fontSize={6}
//                       fontWeight={600}
//                       fontFamily="sans-serif"
//                       style={{ paintOrder: "stroke", stroke: "#07172d", strokeWidth: 2 }}
//                     >
//                       {s.label}
//                     </text>
//                   )}
//                 </g>
//               </Marker>
//             );
//           })}

//           {/* Kuwait destination */}
//           <Marker coordinates={DESTINATION.coords}>
//             <circle r={7} fill="#4f8df7" opacity={0.2}>
//               <animate attributeName="r" from="3" to="12" dur="2s" repeatCount="indefinite" />
//               <animate attributeName="opacity" from="0.35" to="0" dur="2s" repeatCount="indefinite" />
//             </circle>
//             <circle r={4} fill="#fff" />
//             <circle r={2.4} fill="#4f8df7" />
//             <text
//               x={7}
//               y={-5}
//               fill="#fff"
//               fontSize={7}
//               fontWeight={700}
//               fontFamily="sans-serif"
//               style={{ paintOrder: "stroke", stroke: "#07172d", strokeWidth: 2.5 }}
//             >
//               KUWAIT
//             </text>
//           </Marker>
//         </ZoomableGroup>
//       </ComposableMap>

//       {/* Legend */}
//       <div className="absolute left-5 bottom-5 flex flex-wrap gap-2">
//         {REGIONS.map((r) => (
//           <button
//             key={r.id}
//             onClick={() => setActive(active === r.id ? null : r.id)}
//             className="inline-flex items-center gap-2 px-3 py-2 rounded-full border text-[10px] font-bold transition-all"
//             style={{
//               color: active === r.id ? "#fff" : "#a8bad4",
//               background: active === r.id ? `${r.dotColor}25` : "rgba(6,20,38,0.72)",
//               borderColor: active === r.id ? `${r.dotColor}70` : "rgba(255,255,255,0.1)",
//               backdropFilter: "blur(8px)",
//             }}
//           >
//             <span className="w-1.5 h-1.5 rounded-full" style={{ background: r.dotColor }} />
//             {r.label}
//           </button>
//         ))}
//       </div>

//       {/* Destination label */}
//       <div
//         className="absolute right-5 bottom-5 px-3 py-2 rounded-xl border"
//         style={{
//           background: "rgba(6,20,38,0.76)",
//           borderColor: "rgba(255,255,255,0.1)",
//           backdropFilter: "blur(10px)",
//         }}
//       >
//         <div className="text-[9px] uppercase tracking-[0.18em] font-bold" style={{ color: "#6f88aa" }}>
//           Destination
//         </div>
//         <div className="text-[11px] font-bold text-white mt-0.5">{DESTINATION.street}</div>
//         <div className="text-[9px]" style={{ color: "#8ca0bb" }}>
//           {DESTINATION.city}, {DESTINATION.country}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ---------------------------------------------------------------
//    REAL Kuwait location — Google Maps embed (live, zoomable)
// ---------------------------------------------------------------- */
// function KuwaitStreetMap() {
//   return (
//     <div className="relative rounded-[22px] overflow-hidden border" style={{ borderColor: "rgba(21,72,149,0.1)" }}>
//       <div className="absolute z-10 top-3 left-3 flex items-center gap-2 px-3 py-2 rounded-full bg-white/90 backdrop-blur border border-slate-200 shadow-sm pointer-events-none">
//         <Navigation size={13} color="#154895" />
//         <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600">
//           Kuwait location
//         </span>
//       </div>

//       <iframe
//         title="Kuwait office location"
//         src={KUWAIT_EMBED}
//         className="w-full h-[300px] block border-0"
//         loading="lazy"
//         allowFullScreen
//         referrerPolicy="no-referrer-when-downgrade"
//       />

//       <a
//         href={KUWAIT_LINK}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="absolute bottom-3 left-3 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/95 border border-slate-200 shadow-sm text-[11px] font-bold text-[#154895]"
//       >
//         Open in Google Maps <ExternalLink size={12} />
//       </a>
//     </div>
//   );
// }

// function RegionCard({ region, index, active, setActive }) {
//   const selected = active === region.id;

//   return (
//     <motion.button
//       type="button"
//       initial={{ opacity: 0, y: 20 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true }}
//       transition={{ delay: index * 0.07, duration: 0.5 }}
//       whileHover={{ y: -5 }}
//       onClick={() => setActive(selected ? null : region.id)}
//       className="text-left relative rounded-[22px] overflow-hidden border p-6 transition-all duration-300"
//       style={{
//         background: selected ? `${region.dotColor}08` : "#fff",
//         borderColor: selected ? `${region.dotColor}55` : "rgba(21,72,149,0.09)",
//         boxShadow: selected ? `0 18px 50px ${region.dotColor}15` : "0 8px 30px rgba(20,40,70,0.04)",
//       }}
//     >
//       <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: region.dotColor, opacity: selected ? 1 : 0 }} />

//       <div className="flex items-start justify-between gap-4">
//         <div
//           className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
//           style={{ background: `${region.dotColor}12` }}
//         >
//           {region.flag}
//         </div>
//         <span
//           className="text-[9px] uppercase tracking-widest font-bold px-2.5 py-1.5 rounded-full"
//           style={{ color: region.dotColor, background: `${region.dotColor}10` }}
//         >
//           {region.tag}
//         </span>
//       </div>

//       <h3 className="mt-5 text-[17px] font-bold text-slate-900">{region.label}</h3>
//       <p className="mt-2 text-[12.5px] leading-relaxed text-slate-500">{region.desc}</p>

//       <div className="mt-5 flex items-center gap-2">
//         <Users size={14} color={region.dotColor} />
//         <strong className="text-[13px]" style={{ color: region.dotColor }}>
//           {region.workers}
//         </strong>
//         <span className="text-[11px] text-slate-400">candidates</span>
//       </div>

//       <div className="mt-5 flex flex-wrap gap-1.5">
//         {region.countries.slice(0, 5).map((country) => (
//           <span
//             key={country}
//             className="text-[9.5px] font-semibold px-2.5 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-slate-500"
//           >
//             {country}
//           </span>
//         ))}
//         {region.countries.length > 5 && (
//           <span className="text-[9.5px] font-bold px-2 py-1.5" style={{ color: region.dotColor }}>
//             +{region.countries.length - 5} more
//           </span>
//         )}
//       </div>

//       <div className="mt-5 flex items-center gap-1 text-[12px] font-bold" style={{ color: region.dotColor }}>
//         {selected ? "Selected" : "Explore region"}
//         <ArrowRight size={13} />
//       </div>
//     </motion.button>
//   );
// }

// export default function GlobalNetwork() {
//   const [active, setActive] = useState(null);
//   const activeRegion = REGIONS.find((r) => r.id === active);
//   const navigate = useNavigate();

//   return (
//     <section className="relative overflow-hidden py-20" style={{ background: "#f6f8fc" }}>
//       <div className="absolute inset-0 pointer-events-none">
//         <div
//           className="absolute -top-40 right-[-10%] w-[650px] h-[650px] rounded-full"
//           style={{ background: "radial-gradient(circle, rgba(79,141,247,0.10), transparent 68%)" }}
//         />
//         <div
//           className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] rounded-full"
//           style={{ background: "radial-gradient(circle, rgba(216,178,76,0.08), transparent 68%)" }}
//         />
//       </div>

//       <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//         {/* Header */}
//         <div className="grid lg:grid-cols-[1fr_420px] gap-10 items-end mb-12">
//           <div>
//             <motion.div
//               initial={{ opacity: 0, y: 10 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border bg-white"
//               style={{ borderColor: "rgba(21,72,149,0.12)" }}
//             >
//               <span className="w-2 h-2 rounded-full bg-[#d8b24c] animate-pulse" />
//               <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#154895]">
//                 Global Presence
//               </span>
//             </motion.div>

//             <motion.h2
//               initial={{ opacity: 0, y: 15 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.08, duration: 0.6 }}
//               className="mt-5 text-slate-950 font-black leading-[1.03] tracking-tight"
//               style={{ fontSize: "clamp(34px, 5vw, 58px)", fontFamily: "'Playfair Display', Georgia, serif" }}
//             >
//               Global talent.
//               <br />
//               <span style={{ color: "#154895" }}>One destination.</span>
//             </motion.h2>

//             <motion.p
//               initial={{ opacity: 0, y: 10 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.15, duration: 0.5 }}
//               className="mt-5 max-w-[690px] text-[15px] leading-relaxed text-slate-500"
//             >
//               Talent sourced across Asia, Africa, Europe and the Middle East —
//               coordinated for deployment in Kuwait through dedicated local partners.
//             </motion.p>
//           </div>

//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true }}
//             className="rounded-[22px] p-5 border bg-white shadow-[0_15px_50px_rgba(15,35,65,0.07)]"
//             style={{ borderColor: "rgba(21,72,149,0.1)" }}
//           >
//             <div className="flex items-center gap-3">
//               <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#154895]">
//                 <MapPin size={19} color="#fff" />
//               </div>
//               <div>
//                 <div className="text-[9px] uppercase tracking-[0.18em] font-bold text-slate-400">
//                   Primary destination
//                 </div>
//                 <div className="text-[17px] font-black text-slate-900">{DESTINATION.street}</div>
//                 <div className="text-[11px] text-slate-500">
//                   {DESTINATION.city}, {DESTINATION.country}
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Stats */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="grid sm:grid-cols-2 lg:grid-cols-4 rounded-[22px] overflow-hidden mb-10"
//           style={{ background: "#0a1f42", boxShadow: "0 18px 55px rgba(10,31,66,0.16)" }}
//         >
//           {STATS.map((item, index) => (
//             <StatCard key={item.label} item={item} index={index} />
//           ))}
//         </motion.div>

//         {/* Maps */}
//         <div className="grid lg:grid-cols-[1.45fr_0.75fr] gap-5 mb-10">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             className="rounded-[26px] overflow-hidden border bg-white shadow-[0_15px_55px_rgba(15,35,65,0.08)]"
//             style={{ borderColor: "rgba(21,72,149,0.1)" }}
//           >
//             <div className="flex items-center justify-between gap-4 px-6 py-5 border-b">
//               <div className="flex items-center gap-3">
//                 <div className="w-9 h-9 rounded-xl bg-[#154895]/10 flex items-center justify-center">
//                   <Globe size={16} color="#154895" />
//                 </div>
//                 <div>
//                   <div className="text-[12px] font-bold text-slate-800">Global sourcing network</div>
//                   <div className="text-[10px] text-slate-400">Click a region to highlight routes</div>
//                 </div>
//               </div>
//               <div className="hidden sm:flex items-center gap-2 text-[10px] font-semibold text-slate-400">
//                 <span className="w-2 h-2 rounded-full bg-[#39c58a]" />
//                 28+ active countries
//               </div>
//             </div>

//             <div className="p-3">
//               <WorldNetworkMap active={active} setActive={setActive} />
//             </div>

//             <div className="px-6 py-4 border-t bg-slate-50/70">
//               {activeRegion ? (
//                 <motion.div
//                   key={activeRegion.id}
//                   initial={{ opacity: 0, x: -8 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   className="flex flex-wrap items-center gap-4"
//                 >
//                   <span className="text-xl">{activeRegion.flag}</span>
//                   <div>
//                     <div className="text-[14px] font-bold text-slate-900">{activeRegion.label}</div>
//                     <div className="text-[11px] text-slate-500">{activeRegion.desc}</div>
//                   </div>
//                   <div className="ml-auto text-[12px] font-bold" style={{ color: activeRegion.dotColor }}>
//                     {activeRegion.workers} candidates
//                   </div>
//                 </motion.div>
//               ) : (
//                 <div className="text-center text-[11px] text-slate-400">
//                   Select Asia, Africa or Europe & Middle East to highlight sourcing routes.
//                 </div>
//               )}
//             </div>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: 0.08 }}
//             className="bg-white rounded-[26px] p-4 border shadow-[0_15px_55px_rgba(15,35,65,0.08)]"
//             style={{ borderColor: "rgba(21,72,149,0.1)" }}
//           >
//             <div className="px-2 pt-1 pb-3">
//               <div className="text-[12px] font-bold text-slate-800">Destination area</div>
//               <div className="text-[10px] text-slate-400 mt-1">Live map of our Kuwait location</div>
//             </div>

//             <KuwaitStreetMap />

//             <div className="mt-3 grid grid-cols-2 gap-2">
//               <div className="rounded-xl bg-slate-50 p-3">
//                 <div className="text-[9px] uppercase tracking-widest font-bold text-slate-400">Street</div>
//                 <div className="text-[11px] font-bold text-slate-800 mt-1">{DESTINATION.street}</div>
//               </div>
//               <div className="rounded-xl bg-slate-50 p-3">
//                 <div className="text-[9px] uppercase tracking-widest font-bold text-slate-400">City</div>
//                 <div className="text-[11px] font-bold text-slate-800 mt-1">{DESTINATION.city}</div>
//               </div>
//             </div>
//           </motion.div>
//         </div>

//         {/* Region cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
//           {REGIONS.map((region, index) => (
//             <RegionCard key={region.id} region={region} index={index} active={active} setActive={setActive} />
//           ))}
//         </div>

//         {/* Why it works */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="grid lg:grid-cols-2 rounded-[26px] overflow-hidden border bg-white mb-10"
//           style={{ borderColor: "rgba(21,72,149,0.1)", boxShadow: "0 15px 55px rgba(15,35,65,0.06)" }}
//         >
//           <div className="p-8 sm:p-10 lg:p-12 bg-[#0a1f42] relative overflow-hidden">
//             <div
//               className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full"
//               style={{ background: "radial-gradient(circle, rgba(79,141,247,0.25), transparent 65%)" }}
//             />
//             <div className="relative z-10">
//               <div className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#d8b24c]">Why it works</div>
//               <h3
//                 className="mt-4 text-[30px] sm:text-[36px] leading-[1.08] font-black text-white"
//                 style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
//               >
//                 Dedicated partners
//                 <br />
//                 <span className="text-[#6ea2ff]">in every country.</span>
//               </h3>
//               <p className="mt-5 max-w-[470px] text-[13px] leading-relaxed text-slate-300">
//                 Local sourcing teams help coordinate screening, documentation and
//                 candidate preparation before the hiring stage.
//               </p>
//               <motion.button
//                 whileHover={{ x: 3 }}
//                 whileTap={{ scale: 0.98 }}
//                 onClick={() => navigate("/contact")}
//                 className="mt-7 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#154895] text-[12px] font-bold"
//               >
//                 Start a Campaign <ArrowRight size={14} />
//               </motion.button>
//             </div>
//           </div>

//           <div className="p-8 sm:p-10 lg:p-12">
//             {WHY_POINTS.map((item, i) => {
//               const Icon = item.icon;
//               return (
//                 <motion.div
//                   key={item.title}
//                   initial={{ opacity: 0, x: 12 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ delay: i * 0.06 }}
//                   className="flex gap-4 py-4 border-b last:border-b-0"
//                   style={{ borderColor: "rgba(21,72,149,0.07)" }}
//                 >
//                   <div className="w-9 h-9 rounded-xl bg-[#154895]/8 flex items-center justify-center flex-shrink-0">
//                     <Icon size={15} color="#154895" />
//                   </div>
//                   <div>
//                     <div className="text-[13px] font-bold text-slate-900">{item.title}</div>
//                     <div className="text-[11.5px] leading-relaxed text-slate-500 mt-1">{item.body}</div>
//                   </div>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </motion.div>

//         {/* CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 18 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="relative overflow-hidden rounded-[26px] px-7 sm:px-10 py-8"
//           style={{ background: "linear-gradient(120deg, #07172d, #154895)" }}
//         >
//           <div
//             className="absolute inset-0 pointer-events-none"
//             style={{ background: "radial-gradient(circle at 80% 0%, rgba(216,178,76,0.2), transparent 38%)" }}
//           />
//           <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
//             <div>
//               <div className="flex items-center gap-2 text-[#d8b24c] text-[10px] uppercase tracking-[0.2em] font-bold">
//                 <MapPin size={13} />
//                 Kuwait destination
//               </div>
//               <div className="mt-2 text-white text-[18px] font-bold">
//                 {DESTINATION.street}, {DESTINATION.city}, {DESTINATION.country}
//               </div>
//               <div className="mt-1 text-[12px] text-slate-300">
//                 Ready to hire from our global sourcing network?
//               </div>
//             </div>

//             <div className="flex flex-wrap gap-3">
//               <a
//                 href="tel:+96550987778"
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 bg-white/10 text-white text-[12px] font-bold"
//               >
//                 <Phone size={14} /> +965 5098 7778
//               </a>
//               <a
//                 href="mailto:business@starhouserecruitment.com"
//                 className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#154895] text-[12px] font-bold"
//               >
//                 Email Us <ChevronRight size={14} />
//               </a>
//             </div>
//           </div>
//         </motion.div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
//       `}</style>
//     </section>
//   );
// }

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ComposableMap, ZoomableGroup, Geographies, Geography, Marker, Line,
} from "react-simple-maps";
import {
  Globe, MapPin, CheckCircle, ArrowRight, Phone, ChevronRight,
  Zap, Shield, Users, Building2, CalendarDays, Navigation,
  ExternalLink
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const DESTINATION = {
  street: "Street 171",
  city: "Al Kuwayt",
  country: "Kuwait",
  coords: [47.98, 29.37],
};

const KUWAIT_QUERY = `${DESTINATION.street}, ${DESTINATION.city}, ${DESTINATION.country}`;
const KUWAIT_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(KUWAIT_QUERY)}&z=15&output=embed`;
const KUWAIT_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(KUWAIT_QUERY)}`;

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const STATS = [
  { icon: Globe, value: "28+", label: "Countries", accent: "#4f8df7" },
  { icon: Users, value: "50K+", label: "Candidates Assessed", accent: "#d8b24c" },
  { icon: CalendarDays, value: "100+", label: "Campaigns Run", accent: "#39c58a" },
  { icon: Building2, value: "25–30", label: "Days to Deploy", accent: "#f2a93b" },
];

const REGIONS = [
  {
    id: "asia",
    flag: "🌏",
    label: "Asia",
    workers: "35,000+",
    dotColor: "#4f8df7",
    tag: "Largest Pool",
    desc: "Skilled, semi-skilled and domestic workers across a wide range of trades.",
    countries: ["India", "Pakistan", "Nepal", "Bangladesh", "Philippines", "Sri Lanka", "Maldives"],
  },
  {
    id: "africa",
    flag: "🌍",
    label: "Africa",
    workers: "12,000+",
    dotColor: "#d8a12d",
    tag: "Fast Growing",
    desc: "Growing sourcing hub for construction, security and hospitality sectors.",
    countries: ["Ghana", "Kenya", "Nigeria", "Tanzania", "Morocco", "Algeria"],
  },
  {
    id: "europe",
    flag: "🌐",
    label: "Europe & Middle East",
    workers: "3,000+",
    dotColor: "#39b7c9",
    tag: "Specialist Trades",
    desc: "Specialized professionals and skilled trades for demanding projects.",
    countries: ["UK", "Ukraine", "Romania", "Cyprus", "Lebanon", "Armenia", "Moldova", "Russia"],
  },
];

const WHY_POINTS = [
  { icon: Zap, title: "Quality Screening", body: "Pre-qualified candidates before you see a single profile." },
  { icon: Shield, title: "Local Law Compliance", body: "Labor regulations handled by in-country experts." },
  { icon: Users, title: "On-Site Campaigns", body: "Face-to-face screening and real candidate assessments." },
  { icon: ArrowRight, title: "Fast-Track Deployment", body: "25–30 days from interview to arrival in Kuwait." },
  { icon: CheckCircle, title: "Documented Process", body: "A transparent and structured recruitment workflow." },
];

const SOURCES = [
  { label: "India", mapName: "India", coords: [78.96, 20.59], region: "asia" },
  { label: "Pakistan", mapName: "Pakistan", coords: [69.35, 30.38], region: "asia" },
  { label: "Nepal", mapName: "Nepal", coords: [84.12, 28.39], region: "asia" },
  { label: "Bangladesh", mapName: "Bangladesh", coords: [90.36, 23.68], region: "asia" },
  { label: "Philippines", mapName: "Philippines", coords: [121.77, 12.88], region: "asia" },
  { label: "Sri Lanka", mapName: "Sri Lanka", coords: [80.77, 7.87], region: "asia" },
  { label: "Maldives", mapName: "Maldives", coords: [73.22, 3.2], region: "asia" },
  { label: "Ghana", mapName: "Ghana", coords: [-1.02, 7.95], region: "africa" },
  { label: "Kenya", mapName: "Kenya", coords: [37.91, 0.02], region: "africa" },
  { label: "Nigeria", mapName: "Nigeria", coords: [8.68, 9.08], region: "africa" },
  { label: "Tanzania", mapName: "Tanzania", coords: [34.89, -6.37], region: "africa" },
  { label: "Morocco", mapName: "Morocco", coords: [-7.09, 31.79], region: "africa" },
  { label: "Algeria", mapName: "Algeria", coords: [2.63, 28.03], region: "africa" },
  { label: "UK", mapName: "United Kingdom", coords: [-2.5, 54.0], region: "europe" },
  { label: "Ukraine", mapName: "Ukraine", coords: [31.17, 48.38], region: "europe" },
  { label: "Romania", mapName: "Romania", coords: [24.97, 45.94], region: "europe" },
  { label: "Cyprus", mapName: "Cyprus", coords: [33.43, 35.13], region: "europe" },
  { label: "Lebanon", mapName: "Lebanon", coords: [35.86, 33.85], region: "europe" },
  { label: "Armenia", mapName: "Armenia", coords: [45.04, 40.07], region: "europe" },
  { label: "Moldova", mapName: "Moldova", coords: [28.37, 47.41], region: "europe" },
  { label: "Russia", mapName: "Russia", coords: [37.62, 55.75], region: "europe" },
];

const COUNTRY_REGION = Object.fromEntries(SOURCES.map((s) => [s.mapName, s.region]));
const REGION_COLORS = { asia: "#4f8df7", africa: "#d8a12d", europe: "#39b7c9" };

function StatCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      className="flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 border-b sm:border-b-0 sm:border-r border-white/10 last:border-r-0 last:border-b-0"
    >
      <div
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center flex-shrink-0"
        style={{ background: `${item.accent}18`, border: `1px solid ${item.accent}28` }}
      >
        <Icon size={18} color={item.accent} />
      </div>
      <div>
        <div
          className="text-xl sm:text-2xl font-black leading-none"
          style={{ color: "#fff", fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          {item.value}
        </div>
        <div className="text-[11px] sm:text-[12px] mt-1 font-medium text-slate-400">
          {item.label}
        </div>
      </div>
    </motion.div>
  );
}

function WorldNetworkMap({ active, setActive }) {
  return (
    <div className="relative overflow-hidden rounded-2xl sm:rounded-[24px] bg-[#07172d] w-full">
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={{ scale: 160 }}
        className="w-full h-auto min-h-[260px] sm:min-h-[360px]"
      >
        <ZoomableGroup center={[45, 22]} zoom={1.7} minZoom={1.7} maxZoom={1.7}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const rid = COUNTRY_REGION[geo.properties.name];
                const color = rid ? REGION_COLORS[rid] : null;
                const isActive = rid && active === rid;
                const fill = !rid
                  ? "#122c4c"
                  : active === null
                  ? `${color}55`
                  : isActive
                  ? `${color}bb`
                  : "#122c4c";

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => rid && setActive(isActive ? null : rid)}
                    style={{
                      default: { fill, stroke: "#31506f", strokeWidth: 0.4, outline: "none", transition: "fill .3s" },
                      hover: { fill: rid ? `${color}99` : "#17365a", stroke: "#4a6b8f", strokeWidth: 0.5, outline: "none", cursor: rid ? "pointer" : "default" },
                      pressed: { fill: rid ? `${color}cc` : "#122c4c", outline: "none" },
                    }}
                  />
                );
              })
            }
          </Geographies>

          {SOURCES.map((s) => (
            <Line
              key={`route-${s.label}`}
              from={s.coords}
              to={DESTINATION.coords}
              stroke={REGION_COLORS[s.region]}
              strokeWidth={active === s.region ? 1.1 : 0.6}
              strokeLinecap="round"
              strokeDasharray="3 3"
              style={{
                opacity: active === null ? 0.5 : active === s.region ? 1 : 0.08,
                transition: "opacity .3s",
              }}
            />
          ))}

          {SOURCES.map((s) => {
            const selected = active === s.region;
            return (
              <Marker key={`pin-${s.label}`} coordinates={s.coords}>
                <g onClick={() => setActive(selected ? null : s.region)} style={{ cursor: "pointer" }}>
                  <circle
                    r={selected ? 3.2 : 2.2}
                    fill={REGION_COLORS[s.region]}
                    stroke="#07172d"
                    strokeWidth={0.8}
                    opacity={active === null || selected ? 1 : 0.25}
                  />
                  {selected && (
                    <text
                      y={-6}
                      textAnchor="middle"
                      fill="#dbeafe"
                      fontSize={6}
                      fontWeight={600}
                      fontFamily="sans-serif"
                      style={{ paintOrder: "stroke", stroke: "#07172d", strokeWidth: 2 }}
                    >
                      {s.label}
                    </text>
                  )}
                </g>
              </Marker>
            );
          })}

          <Marker coordinates={DESTINATION.coords}>
            <circle r={7} fill="#4f8df7" opacity={0.2}>
              <animate attributeName="r" from="3" to="12" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.35" to="0" dur="2s" repeatCount="indefinite" />
            </circle>
            <circle r={4} fill="#fff" />
            <circle r={2.4} fill="#4f8df7" />
            <text
              x={7}
              y={-5}
              fill="#fff"
              fontSize={7}
              fontWeight={700}
              fontFamily="sans-serif"
              style={{ paintOrder: "stroke", stroke: "#07172d", strokeWidth: 2.5 }}
            >
              KUWAIT
            </text>
          </Marker>
        </ZoomableGroup>
      </ComposableMap>

      {/* Legend */}
      <div className="absolute left-3 sm:left-5 bottom-3 sm:bottom-5 flex flex-wrap gap-1.5 sm:gap-2 max-w-[calc(100%-120px)]">
        {REGIONS.map((r) => (
          <button
            key={r.id}
            onClick={() => setActive(active === r.id ? null : r.id)}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full border text-[9px] sm:text-[10px] font-bold transition-all"
            style={{
              color: active === r.id ? "#fff" : "#a8bad4",
              background: active === r.id ? `${r.dotColor}25` : "rgba(6,20,38,0.72)",
              borderColor: active === r.id ? `${r.dotColor}70` : "rgba(255,255,255,0.1)",
              backdropFilter: "blur(8px)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: r.dotColor }} />
            {r.label}
          </button>
        ))}
      </div>

      {/* Destination label */}
      <div
        className="absolute right-3 sm:right-5 bottom-3 sm:bottom-5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border text-right"
        style={{
          background: "rgba(6,20,38,0.76)",
          borderColor: "rgba(255,255,255,0.1)",
          backdropFilter: "blur(10px)",
        }}
      >
        <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] font-bold text-slate-400">
          Destination
        </div>
        <div className="text-[10px] sm:text-[11px] font-bold text-white mt-0.5">{DESTINATION.street}</div>
        <div className="text-[8px] sm:text-[9px] text-slate-400">
          {DESTINATION.city}, {DESTINATION.country}
        </div>
      </div>
    </div>
  );
}

function KuwaitStreetMap() {
  return (
    <div className="relative rounded-xl sm:rounded-[22px] overflow-hidden border border-blue-900/10">
      <div className="absolute z-10 top-2.5 left-2.5 sm:top-3 sm:left-3 flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-full bg-white/90 backdrop-blur border border-slate-200 shadow-sm pointer-events-none">
        <Navigation size={12} color="#154895" />
        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-slate-600">
          Kuwait location
        </span>
      </div>

      <iframe
        title="Kuwait office location"
        src={KUWAIT_EMBED}
        className="w-full h-[220px] sm:h-[280px] lg:h-[300px] block border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />

      <a
        href={KUWAIT_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-2.5 left-2.5 sm:bottom-3 sm:left-3 inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl bg-white/95 border border-slate-200 shadow-sm text-[10px] sm:text-[11px] font-bold text-[#154895]"
      >
        Open in Google Maps <ExternalLink size={11} />
      </a>
    </div>
  );
}

function RegionCard({ region, index, active, setActive }) {
  const selected = active === region.id;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      whileHover={{ y: -4 }}
      onClick={() => setActive(selected ? null : region.id)}
      className="text-left relative rounded-2xl sm:rounded-[22px] overflow-hidden border p-5 sm:p-6 transition-all duration-300 w-full flex flex-col justify-between"
      style={{
        background: selected ? `${region.dotColor}08` : "#fff",
        borderColor: selected ? `${region.dotColor}55` : "rgba(21,72,149,0.09)",
        boxShadow: selected ? `0 18px 50px ${region.dotColor}15` : "0 8px 30px rgba(20,40,70,0.04)",
      }}
    >
      <div>
        <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: region.dotColor, opacity: selected ? 1 : 0 }} />

        <div className="flex items-start justify-between gap-3">
          <div
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl"
            style={{ background: `${region.dotColor}12` }}
          >
            {region.flag}
          </div>
          <span
            className="text-[8.5px] sm:text-[9px] uppercase tracking-widest font-bold px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full"
            style={{ color: region.dotColor, background: `${region.dotColor}10` }}
          >
            {region.tag}
          </span>
        </div>

        <h3 className="mt-4 sm:mt-5 text-base sm:text-[17px] font-bold text-slate-900">{region.label}</h3>
        <p className="mt-1.5 sm:mt-2 text-xs sm:text-[12.5px] leading-relaxed text-slate-500">{region.desc}</p>

        <div className="mt-4 sm:mt-5 flex items-center gap-2">
          <Users size={14} color={region.dotColor} />
          <strong className="text-xs sm:text-[13px]" style={{ color: region.dotColor }}>
            {region.workers}
          </strong>
          <span className="text-[10px] sm:text-[11px] text-slate-400">candidates</span>
        </div>

        <div className="mt-4 sm:mt-5 flex flex-wrap gap-1 sm:gap-1.5">
          {region.countries.slice(0, 5).map((country) => (
            <span
              key={country}
              className="text-[9px] sm:text-[9.5px] font-semibold px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full bg-slate-50 border border-slate-100 text-slate-500"
            >
              {country}
            </span>
          ))}
          {region.countries.length > 5 && (
            <span className="text-[9px] sm:text-[9.5px] font-bold px-1.5 py-1 sm:py-1.5" style={{ color: region.dotColor }}>
              +{region.countries.length - 5} more
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-1 text-xs font-bold" style={{ color: region.dotColor }}>
        {selected ? "Selected" : "Explore region"}
        <ArrowRight size={13} />
      </div>
    </motion.button>
  );
}

export default function GlobalNetwork() {
  const [active, setActive] = useState(null);
  const activeRegion = REGIONS.find((r) => r.id === active);
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden py-10 sm:py-16 lg:py-20 bg-[#f6f8fc]">
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-40 right-[-10%] w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(79,141,247,0.10), transparent 68%)" }}
        />
        <div
          className="absolute bottom-0 left-[-10%] w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(216,178,76,0.08), transparent 68%)" }}
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-6 sm:gap-8 lg:gap-10 items-end mb-8 sm:mb-12">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full border bg-white border-blue-900/10"
            >
              <span className="w-2 h-2 rounded-full bg-[#d8b24c] animate-pulse" />
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] font-bold text-[#154895]">
                Global Presence
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08, duration: 0.6 }}
              className="mt-3 sm:mt-5 text-slate-950 font-black leading-[1.08] tracking-tight text-3xl sm:text-4xl lg:text-5xl xl:text-[58px]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              Global talent.
              <br />
              <span style={{ color: "#154895" }}>One destination.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-3 sm:mt-5 max-w-[690px] text-xs sm:text-sm lg:text-[15px] leading-relaxed text-slate-500"
            >
              Talent sourced across Asia, Africa, Europe and the Middle East —
              coordinated for deployment in Kuwait through dedicated local partners.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl sm:rounded-[22px] p-4 sm:p-5 border bg-white border-blue-900/10 shadow-[0_15px_50px_rgba(15,35,65,0.07)]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl flex items-center justify-center bg-[#154895] flex-shrink-0">
                <MapPin size={18} color="#fff" />
              </div>
              <div>
                <div className="text-[8px] sm:text-[9px] uppercase tracking-[0.18em] font-bold text-slate-400">
                  Primary destination
                </div>
                <div className="text-base sm:text-[17px] font-black text-slate-900">{DESTINATION.street}</div>
                <div className="text-[10px] sm:text-[11px] text-slate-500">
                  {DESTINATION.city}, {DESTINATION.country}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 rounded-2xl sm:rounded-[22px] overflow-hidden mb-8 sm:mb-10 bg-[#0a1f42] shadow-[0_18px_55px_rgba(10,31,66,0.16)]"
        >
          {STATS.map((item, index) => (
            <StatCard key={item.label} item={item} index={index} />
          ))}
        </motion.div>

        {/* Maps */}
        <div className="grid lg:grid-cols-[1fr_360px] xl:grid-cols-[1.45fr_0.75fr] gap-5 mb-8 sm:mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl sm:rounded-[26px] overflow-hidden border bg-white border-blue-900/10 shadow-[0_15px_55px_rgba(15,35,65,0.08)] flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-4 border-b">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#154895]/10 flex items-center justify-center flex-shrink-0">
                  <Globe size={16} color="#154895" />
                </div>
                <div>
                  <div className="text-xs sm:text-[12px] font-bold text-slate-800">Global sourcing network</div>
                  <div className="text-[9px] sm:text-[10px] text-slate-400">Click a region to highlight routes</div>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 text-[10px] font-semibold text-slate-400">
                <span className="w-2 h-2 rounded-full bg-[#39c58a]" />
                28+ active countries
              </div>
            </div>

            <div className="p-2 sm:p-3">
              <WorldNetworkMap active={active} setActive={setActive} />
            </div>

            <div className="px-4 sm:px-6 py-3.5 border-t bg-slate-50/70">
              {activeRegion ? (
                <motion.div
                  key={activeRegion.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex flex-wrap items-center gap-3 sm:gap-4"
                >
                  <span className="text-lg sm:text-xl">{activeRegion.flag}</span>
                  <div>
                    <div className="text-xs sm:text-[14px] font-bold text-slate-900">{activeRegion.label}</div>
                    <div className="text-[10px] sm:text-[11px] text-slate-500">{activeRegion.desc}</div>
                  </div>
                  <div className="ml-auto text-xs sm:text-[12px] font-bold" style={{ color: activeRegion.dotColor }}>
                    {activeRegion.workers} candidates
                  </div>
                </motion.div>
              ) : (
                <div className="text-center text-[10px] sm:text-[11px] text-slate-400">
                  Select Asia, Africa or Europe & Middle East to highlight sourcing routes.
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="bg-white rounded-2xl sm:rounded-[26px] p-3.5 sm:p-4 border border-blue-900/10 shadow-[0_15px_55px_rgba(15,35,65,0.08)] flex flex-col justify-between"
          >
            <div>
              <div className="px-2 pt-1 pb-3">
                <div className="text-xs sm:text-[12px] font-bold text-slate-800">Destination area</div>
                <div className="text-[9px] sm:text-[10px] text-slate-400 mt-0.5">Live map of our Kuwait location</div>
              </div>

              <KuwaitStreetMap />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-slate-50 p-2.5 sm:p-3">
                <div className="text-[8px] sm:text-[9px] uppercase tracking-widest font-bold text-slate-400">Street</div>
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-800 mt-0.5">{DESTINATION.street}</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-2.5 sm:p-3">
                <div className="text-[8px] sm:text-[9px] uppercase tracking-widest font-bold text-slate-400">City</div>
                <div className="text-[10px] sm:text-[11px] font-bold text-slate-800 mt-0.5">{DESTINATION.city}</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Region cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-8 sm:mb-10">
          {REGIONS.map((region, index) => (
            <RegionCard key={region.id} region={region} index={index} active={active} setActive={setActive} />
          ))}
        </div>

        {/* Why it works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 rounded-2xl sm:rounded-[26px] overflow-hidden border bg-white border-blue-900/10 shadow-[0_15px_55px_rgba(15,35,65,0.06)] mb-8 sm:mb-10"
        >
          <div className="p-6 sm:p-8 lg:p-12 bg-[#0a1f42] relative overflow-hidden flex flex-col justify-between">
            <div
              className="absolute -right-20 -bottom-20 w-56 sm:w-72 h-56 sm:h-72 rounded-full"
              style={{ background: "radial-gradient(circle, rgba(79,141,247,0.25), transparent 65%)" }}
            />
            <div className="relative z-10">
              <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold text-[#d8b24c]">Why it works</div>
              <h3
                className="mt-3 sm:mt-4 text-2xl sm:text-3xl lg:text-[36px] leading-[1.1] font-black text-white"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Dedicated partners
                <br />
                <span className="text-[#6ea2ff]">in every country.</span>
              </h3>
              <p className="mt-3 sm:mt-5 max-w-[470px] text-xs sm:text-[13px] leading-relaxed text-slate-300">
                Local sourcing teams help coordinate screening, documentation and
                candidate preparation before the hiring stage.
              </p>
            </div>
            
            <div className="relative z-10 mt-6 sm:mt-8">
              <motion.button
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate("/contact")}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white text-[#154895] text-xs font-bold"
              >
                Start a Campaign <ArrowRight size={14} />
              </motion.button>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:p-10 divide-y divide-blue-900/5">
            {WHY_POINTS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex gap-3.5 sm:gap-4 py-3.5 sm:py-4 first:pt-0 last:pb-0"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#154895]/8 flex items-center justify-center flex-shrink-0">
                    <Icon size={15} color="#154895" />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-slate-900">{item.title}</div>
                    <div className="text-[11px] sm:text-[11.5px] leading-relaxed text-slate-500 mt-0.5 sm:mt-1">{item.body}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl sm:rounded-[26px] px-5 sm:px-8 lg:px-10 py-6 sm:py-8 bg-gradient-to-r from-[#07172d] to-[#154895]"
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(circle at 80% 0%, rgba(216,178,76,0.2), transparent 38%)" }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 sm:gap-6">
            <div>
              <div className="flex items-center gap-1.5 text-[#d8b24c] text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-bold">
                <MapPin size={12} />
                Kuwait destination
              </div>
              <div className="mt-1.5 sm:mt-2 text-white text-base sm:text-lg font-bold">
                {DESTINATION.street}, {DESTINATION.city}, {DESTINATION.country}
              </div>
              <div className="mt-0.5 sm:mt-1 text-xs text-slate-300">
                Ready to hire from our global sourcing network?
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 sm:gap-3 w-full sm:w-auto">
              <a
                href="tel:+96550987778"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-white/20 bg-white/10 text-white text-xs font-bold flex-1 sm:flex-none"
              >
                <Phone size={14} /> +965 5098 7778
              </a>
              <a
                href="mailto:business@starhouserecruitment.com"
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-white text-[#154895] text-xs font-bold flex-1 sm:flex-none"
              >
                Email Us <ChevronRight size={14} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
      `}</style>
    </section>
  );
}