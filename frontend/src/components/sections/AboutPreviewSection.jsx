// // // import { motion, useInView } from "framer-motion";
// // // import { ArrowRight, Award, Users, Globe, Shield, TrendingUp, CheckCircle, ChevronRight } from "lucide-react";
// // // import { useRef } from "react";

// // // /* ─── Asliya Manpower Features ─── */
// // // const highlights = [
// // //   { icon: Award,      label: "Ministry Licensed",  desc: "Ministry of Labor License No: 618"      },
// // //   { icon: Shield,     label: "Supreme Committee",  desc: "Approved for major Qatari projects"    },
// // //   { icon: Users,      label: "Pre-Screened Talent",desc: "Rigorous testing & sourcing pipeline"  },
// // //   { icon: Globe,      label: "28+ Source Countries",desc: "Global recruitment infrastructure"    },
// // //   { icon: TrendingUp, label: "25-30 Days Delivery",desc: "Industry-leading deployment speed"   },
// // // ];

// // // /* ─── Asliya's Real Milestone Timeline ─── */
// // // const milestones = [
// // //   { year: "2018", event: "Established in Doha, Qatar to redefine workforce supply" },
// // //   { year: "2020", event: "Mobilized massive workforce during global supply chain challenges" },
// // //   { year: "2022", event: "Key deployment partner for prestigious FIFA infrastructure projects" },
// // //   { year: "2026", event: "Reached 20,000+ successful deployments across 300+ corporate clients" },
// // // ];

// // // /* ─── Asliya's Verified Core Stats ─── */
// // // const coreStats = [
// // //   { value: "7+", label: "Years" },
// // //   { value: "20K+", label: "Placed" },
// // //   { value: "300+", label: "Clients" },
// // // ];

// // // function Btn({ children, variant = "primary", href = "#", icon: Icon }) {
// // //   const base = "inline-flex items-center justify-center gap-2 font-bold text-[13px] sm:text-[14px] px-5 sm:px-7 py-[11px] sm:py-[13px] rounded-[12px] transition-all duration-250 cursor-pointer whitespace-nowrap w-full sm:w-auto";
// // //   const styles = {
// // //     primary: { background: "#154895", color: "#fff", boxShadow: "0 4px 20px rgba(21,72,149,0.32)" },
// // //     outline:  { background: "transparent", color: "#154895", border: "2px solid rgba(21,72,149,0.28)" },
// // //   };
// // //   return (
// // //     <motion.a
// // //       href={href}
// // //       className={base}
// // //       style={styles[variant]}
// // //       whileHover={{ 
// // //         scale: 1.02, 
// // //         y: -1,
// // //         boxShadow: variant === "primary" ? "0 8px 28px rgba(21,72,149,0.42)" : undefined,
// // //         background: variant === "outline" ? "rgba(21,72,149,0.06)" : "#1a58b8",
// // //       }}
// // //       whileTap={{ scale: 0.98 }}
// // //       transition={{ type: "spring", stiffness: 400, damping: 22 }}
// // //     >
// // //       {children}
// // //       {Icon && <Icon size={15} className="flex-shrink-0" />}
// // //     </motion.a>
// // //   );
// // // }

// // // export default function AboutPreviewSection() {
// // //   const sectionRef = useRef(null);

// // //   return (
// // //     <section
// // //       ref={sectionRef}
// // //       className="relative py-16 md:py-24 lg:py-28 overflow-hidden"
// // //       style={{ background: "linear-gradient(160deg, #f4f8ff 0%, #fafbff 60%, #f0f4fc 100%)" }}
// // //     >
      
// // //       {/* Background Orbs */}
// // //       <div className="absolute inset-0 pointer-events-none overflow-hidden">
// // //         <div
// // //           className="absolute rounded-full w-[400px] h-[400px] md:w-[700px] md:h-[700px]"
// // //           style={{
// // //             top: "-10%", right: "-15%",
// // //             background: "radial-gradient(circle, rgba(21,72,149,0.06) 0%, transparent 70%)",
// // //             filter: "blur(80px)",
// // //           }}
// // //         />
// // //         <div
// // //           className="absolute rounded-full w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
// // //           style={{
// // //             bottom: "0%", left: "-8%",
// // //             background: "radial-gradient(circle, rgba(230,34,36,0.05) 0%, transparent 70%)",
// // //             filter: "blur(60px)",
// // //           }}
// // //         />
// // //         <div
// // //           className="absolute inset-0 opacity-[0.025]"
// // //           style={{
// // //             backgroundImage: "radial-gradient(circle, #154895 1px, transparent 1px)",
// // //             backgroundSize: "36px 36px",
// // //           }}
// // //         />
// // //       </div>

// // //       <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12" style={{ zIndex: 2 }}>
// // //         <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-16 2xl:gap-24 items-center">

// // //           {/* ═══ LEFT COLUMN: Visual Milestone Card ─── */}
// // //           <motion.div
// // //             initial={{ opacity: 0, x: -30 }}
// // //             whileInView={{ opacity: 1, x: 0 }}
// // //             viewport={{ once: true, margin: "-40px" }}
// // //             transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
// // //             className="relative w-full max-w-[540px] lg:max-w-none mx-auto order-2 lg:order-1"
// // //           >
// // //             {/* Decorative dashed outline border */}
// // //             <div
// // //               className="hidden sm:block absolute -top-5 -left-5 w-44 h-44 xl:w-56 xl:h-56 rounded-[28px] pointer-events-none"
// // //               style={{ border: "2px dashed rgba(21,72,149,0.12)", zIndex: 0 }}
// // //             />

// // //             {/* Glowing Main Container Card */}
// // //             <div
// // //               className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden aspect-auto xl:aspect-[4/5] shadow-2xl w-full"
// // //               style={{
// // //                 background: "linear-gradient(145deg, #0a1f42 0%, #154895 55%, #1a5caa 100%)",
// // //                 boxShadow: "0 24px 60px rgba(21,72,149,0.3)",
// // //               }}
// // //             >
// // //               <div
// // //                 className="absolute inset-0"
// // //                 style={{
// // //                   background: `
// // //                     radial-gradient(ellipse at 15% 85%, rgba(230,34,36,0.22) 0%, transparent 45%),
// // //                     radial-gradient(ellipse at 85% 15%, rgba(100,160,255,0.15) 0%, transparent 45%)
// // //                   `,
// // //                 }}
// // //               />
               
// // //               <div
// // //                 className="absolute inset-0 opacity-[0.05]"
// // //                 style={{
// // //                   backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
// // //                   backgroundSize: "22px 22px",
// // //                 }}
// // //               />
            
// // //               <div className="absolute top-6 right-6 w-16 h-16 rounded-[14px]" style={{ border: "1.5px solid rgba(255,255,255,0.08)" }} />
// // //               <div className="absolute bottom-6 left-6 w-12 h-12 rounded-[12px]" style={{ border: "1.5px solid rgba(255,255,255,0.08)" }} />

// // //               {/* Inner Card Content */}
// // //               <div className="relative z-10 flex flex-col items-center justify-center h-full px-5 sm:px-8 xl:px-10 py-10 lg:py-8 xl:py-12 text-center">
              
// // //                 <motion.div
// // //                   initial={{ scale: 0.8, opacity: 0 }}
// // //                   whileInView={{ scale: 1, opacity: 1 }}
// // //                   viewport={{ once: true }}
// // //                   transition={{ delay: 0.2, duration: 0.5 }}
// // //                   className="w-16 h-16 xl:w-20 xl:h-20 rounded-[18px] xl:rounded-[22px] flex items-center justify-center mb-5 xl:mb-6"
// // //                   style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", border: "1.5px solid rgba(255,255,255,0.15)" }}
// // //                 >
// // //                   <Users className="w-8 h-8 xl:w-10 xl:h-10 text-white/90" strokeWidth={1.5} />
// // //                 </motion.div>

// // //                 <motion.h3
// // //                   initial={{ opacity: 0, y: 10 }}
// // //                   whileInView={{ opacity: 1, y: 0 }}
// // //                   viewport={{ once: true }}
// // //                   className="text-white font-black text-[22px] sm:text-[24px] xl:text-[28px] leading-tight mb-2.5"
// // //                   style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
// // //                 >
// // //                   7+ Years of<br />Manpower Excellence
// // //                 </motion.h3>
                
// // //                 <motion.p
// // //                   initial={{ opacity: 0 }}
// // //                   whileInView={{ opacity: 1 }}
// // //                   viewport={{ once: true }}
// // //                   className="text-[12.5px] sm:text-[13.5px] leading-relaxed mb-6 xl:mb-8 max-w-[280px]"
// // //                   style={{ color: "rgba(255,255,255,0.55)" }}
// // //                 >
// // //                   From strategic roots in 2018 to Qatar's premier corporate labor supply partner.
// // //                 </motion.p>

// // //                 {/* Core Stats Grid */}
// // //                 <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-[420px]">
// // //                   {coreStats.map((s, i) => (
// // //                     <motion.div
// // //                       key={s.label}
// // //                       initial={{ opacity: 0, y: 10 }}
// // //                       whileInView={{ opacity: 1, y: 0 }}
// // //                       viewport={{ once: true }}
// // //                       transition={{ delay: 0.1 + i * 0.05 }}
// // //                       className="rounded-[12px] py-2.5 sm:py-3 text-center"
// // //                       style={{ background: "rgba(255,255,255,0.08)" }}
// // //                     >
// // //                       <div className="text-white font-black text-[17px] sm:text-[20px] leading-none">{s.value}</div>
// // //                       <div className="text-[9.5px] sm:text-[10px] mt-1 font-semibold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
// // //                     </motion.div>
// // //                   ))}
// // //                 </div>

// // //                 {/* Dynamic Timeline Wrapper */}
// // //                 <div className="w-full max-w-[440px] mt-6 xl:mt-8 space-y-3 sm:space-y-3.5 border-t border-white/10 pt-5 xl:pt-6">
// // //                   {milestones.map((m, i) => (
// // //                     <motion.div
// // //                       key={m.year}
// // //                       initial={{ opacity: 0, x: -10 }}
// // //                       whileInView={{ opacity: 1, x: 0 }}
// // //                       viewport={{ once: true }}
// // //                       transition={{ delay: 0.2 + i * 0.05 }}
// // //                       className="flex items-start gap-2.5 sm:gap-3 text-left"
// // //                     >
// // //                       <span
// // //                         className="flex-shrink-0 text-[9.5px] sm:text-[10px] font-black px-1.5 py-[2px] rounded-md mt-[2px]"
// // //                         style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.85)" }}
// // //                       >
// // //                         {m.year}
// // //                       </span>
// // //                       <span className="text-[11px] sm:text-[12px] lg:text-[11px] xl:text-[12.5px] leading-snug text-white/50">
// // //                         {m.event}
// // //                       </span>
// // //                     </motion.div>
// // //                   ))}
// // //                 </div>
// // //               </div>
// // //             </div>

// // //             {/* Bottom Right Floating Badge */}
// // //             <motion.div
// // //               initial={{ opacity: 0, scale: 0.8, y: 10 }}
// // //               whileInView={{ opacity: 1, scale: 1, y: 0 }}
// // //               viewport={{ once: true }}
// // //               transition={{ delay: 0.3, duration: 0.5 }}
// // //               className="absolute -bottom-4 -right-2 sm:-right-4 rounded-[16px] p-3 sm:p-4 shadow-xl z-20"
// // //               style={{
// // //                 background: "rgba(255,255,255,0.96)",
// // //                 border: "0.5px solid rgba(21,72,149,0.12)",
// // //                 backdropFilter: "blur(16px)",
// // //                 boxShadow: "0 12px 32px rgba(21,72,149,0.15)",
// // //               }}
// // //             >
// // //               <div
// // //                 className="text-[24px] sm:text-[30px] font-black leading-none"
// // //                 style={{ color: "#154895", fontFamily: "'Playfair Display', Georgia, serif" }}
// // //               >
// // //                 100%
// // //               </div>
// // //               <div className="text-[9.5px] sm:text-[11px] font-bold mt-[2px] text-gray-500 leading-tight">
// // //                 Qatar Labor Law<br />Compliant Agency
// // //               </div>
// // //             </motion.div>

// // //             {/* Top Left Floating Certification Badge */}
// // //             <motion.div
// // //               initial={{ opacity: 0, scale: 0.8, y: -10 }}
// // //               whileInView={{ opacity: 1, scale: 1, y: 0 }}
// // //               viewport={{ once: true }}
// // //               transition={{ delay: 0.35, duration: 0.5 }}
// // //               className="absolute -top-4 -left-2 sm:-left-4 rounded-[14px] px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 z-20"
// // //               style={{
// // //                 background: "rgba(255,255,255,0.95)",
// // //                 border: "0.5px solid rgba(21,72,149,0.1)",
// // //                 backdropFilter: "blur(16px)",
// // //                 boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
// // //               }}
// // //             >
// // //               <div
// // //                 className="w-6 h-6 sm:w-7 sm:h-7 rounded-[8px] flex items-center justify-center flex-shrink-0"
// // //                 style={{ background: "rgba(16,185,129,0.1)" }}
// // //               >
// // //                 <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
// // //               </div>
// // //               <div>
// // //                 <div className="text-[10px] sm:text-[11px] font-bold text-gray-800 leading-none">License #618</div>
// // //                 <div className="text-[9px] sm:text-[10px] text-gray-400 mt-[2px]">Ministry Approved</div>
// // //               </div>
// // //             </motion.div>
// // //           </motion.div>

// // //           {/* ═══ RIGHT COLUMN: Content Text ─── */}
// // //           <motion.div
// // //             initial={{ opacity: 0, x: 30 }}
// // //             whileInView={{ opacity: 1, x: 0 }}
// // //             viewport={{ once: true, margin: "-40px" }}
// // //             transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
// // //             className="order-1 lg:order-2"
// // //           >
// // //             {/* Section Eyebrow */}
// // //             <div
// // //               className="inline-flex items-center gap-2 mb-4 sm:mb-5 rounded-full px-3.5 py-[6px] border text-[11px] sm:text-[12px] font-bold uppercase tracking-widest"
// // //               style={{
// // //                 background: "rgba(21,72,149,0.06)",
// // //                 borderColor: "rgba(21,72,149,0.14)",
// // //                 color: "#154895",
// // //               }}
// // //             >
// // //               <span
// // //                 className="w-[6px] h-[6px] rounded-full flex-shrink-0"
// // //                 style={{ background: "#e62224", animation: "pulse-dot 2s ease-in-out infinite" }}
// // //               />
// // //               About Asliya Manpower
// // //             </div>

// // //             {/* Main Section Title */}
// // //             <h2
// // //               className="font-black text-gray-900 leading-[1.15] lg:leading-[1.1] tracking-tight mb-5 sm:mb-6"
// // //               style={{
// // //                 fontSize: "clamp(26px, 3.8vw, 42px)",
// // //                 fontFamily: "'Playfair Display', Georgia, serif",
// // //               }}
// // //             >
// // //               Your Trusted Corporate <br className="hidden sm:inline" />
// // //               <span style={{ color: "#154895" }}>Workforce Supply</span> Partner
// // //             </h2>

// // //             {/* Paragraphs */}
// // //             <div className="space-y-4 mb-6 sm:mb-8 text-gray-600">
// // //               <p className="text-[14.5px] sm:text-[16px] leading-relaxed">
// // //                 Established with a vision to streamline bulk labor deployment, <strong className="text-gray-800 font-semibold">Asliya Manpower</strong> has
// // //                 solidified its position as a certified leader in Qatar's manpower sector. We specialize in fast-tracked recruitment, legally mobilizing fully compliant skilled and semi-skilled talent from 28+ source countries.
// // //               </p>
// // //               <p className="text-[14px] sm:text-[15px] leading-relaxed text-gray-500">
// // //                 Operating under Ministry of Labor License No. 618 and fully approved by the Supreme Committee, we handle the entire deployment lifecycle—from biometric screening and trade testing to final on-site mobilization within 25-30 days.
// // //               </p>
// // //             </div>

// // //             {/* Highlighted Feature Grid */}
// // //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 sm:mb-10">
// // //               {highlights.map(({ icon: Icon, label, desc }, i) => (
// // //                 <motion.div
// // //                   key={label}
// // //                   initial={{ opacity: 0, y: 8 }}
// // //                   whileInView={{ opacity: 1, y: 0 }}
// // //                   viewport={{ once: true }}
// // //                   transition={{ delay: 0.1 + i * 0.05 }}
// // //                   className="flex items-center gap-3 rounded-[14px] px-3.5 py-3.5 border transition-all duration-250 group cursor-default"
// // //                   style={{
// // //                     background: "rgba(255,255,255,0.75)",
// // //                     borderColor: "rgba(21,72,149,0.06)",
// // //                     backdropFilter: "blur(10px)",
// // //                   }}
// // //                   onMouseEnter={e => {
// // //                     e.currentTarget.style.borderColor = "rgba(21,72,149,0.2)";
// // //                     e.currentTarget.style.boxShadow = "0 4px 16px rgba(21,72,149,0.06)";
// // //                   }}
// // //                   onMouseLeave={e => {
// // //                     e.currentTarget.style.borderColor = "rgba(21,72,149,0.06)";
// // //                     e.currentTarget.style.boxShadow = "none";
// // //                   }}
// // //                 >
// // //                   <div
// // //                     className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-colors duration-250"
// // //                     style={{ background: "rgba(21,72,149,0.07)" }}
// // //                   >
// // //                     <Icon className="w-4 h-4 sm:w-[17px] sm:h-[17px] text-[#154895]" strokeWidth={1.8} />
// // //                   </div>
// // //                   <div className="min-w-0">
// // //                     <div className="text-[12.5px] sm:text-[13px] font-bold text-gray-800 truncate">{label}</div>
// // //                     <div className="text-[11px] sm:text-[11.5px] text-gray-400 truncate">{desc}</div>
// // //                   </div>
// // //                   <ChevronRight size={13} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-[#154895] flex-shrink-0" />
// // //                 </motion.div>
// // //               ))}
// // //             </div>

// // //             {/* CTA Action Buttons */}
// // //             <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
// // //               <Btn href="/about" icon={ArrowRight}>Our Track Record</Btn>
// // //               <Btn href="/contact" variant="outline">Request Proposal</Btn>
// // //             </div>
// // //           </motion.div>

// // //         </div>
// // //       </div>

// // //       <style>{`
// // //         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
// // //         @keyframes pulse-dot {
// // //           0%, 100% { transform: scale(1); opacity: 1; }
// // //           50% { transform: scale(1.4); opacity: 0.5; }
// // //         }
// // //       `}</style>
// // //     </section>
// // //   );
// // // }

// // import { motion, useInView } from "framer-motion";
// // import { ArrowRight, Award, Users, Globe, Shield, TrendingUp, CheckCircle, ChevronRight } from "lucide-react";
// // import { useRef } from "react";

// // /* ─── Brand palette (matches Navbar.jsx / Footer.jsx / HeroSection.jsx / StatsSection.jsx) ─── */
// // const BRAND = {
// //   navy: "#0d2a56",
// //   navyDark: "#081a38",
// //   royal: "#1d4fa0",
// //   royalLight: "#3766b8",
// //   gold: "#d1a125",
// //   goldLight: "#eccd76",
// // };

// // /* ─── Star House Recruitment Company Features ─── */
// // const highlights = [
// //   { icon: Award,      label: "Government Licensed",  desc: "Registered manpower recruitment agency"      },
// //   { icon: Shield,     label: "ISO 9001 Certified",  desc: "Quality-assured recruitment processes"    },
// //   { icon: Users,      label: "Pre-Screened Talent",desc: "Rigorous testing & sourcing pipeline"  },
// //   { icon: Globe,      label: "28+ Source Countries",desc: "Global recruitment infrastructure"    },
// //   { icon: TrendingUp, label: "25-30 Days Delivery",desc: "Industry-leading deployment speed"   },
// // ];

// // /* ─── Capability milestones (kept general — no invented company history) ─── */
// // const milestones = [
// //   { tag: "Foundation", event: "Built to simplify bulk workforce supply for Kuwait's businesses" },
// //   { tag: "Network", event: "Grew a sourcing pipeline spanning 28+ countries" },
// //   { tag: "Scale", event: "Mobilized large-scale workforce deployments for corporate clients" },
// //   { tag: "Today", event: "20,000+ successful placements across 300+ corporate clients" },
// // ];

// // /* ─── Core Stats ─── */
// // const coreStats = [
// //   { value: "7+", label: "Years" },
// //   { value: "20K+", label: "Placed" },
// //   { value: "300+", label: "Clients" },
// // ];

// // function Btn({ children, variant = "primary", href = "#", icon: Icon }) {
// //   const base = "inline-flex items-center justify-center gap-2 font-bold text-[13px] sm:text-[14px] px-5 sm:px-7 py-[11px] sm:py-[13px] rounded-[12px] transition-all duration-250 cursor-pointer whitespace-nowrap w-full sm:w-auto";
// //   const styles = {
// //     primary: { background: BRAND.royal, color: "#fff", boxShadow: "0 4px 20px rgba(29,79,160,0.32)", borderBottom: `2px solid ${BRAND.gold}` },
// //     outline:  { background: "transparent", color: BRAND.royal, border: "2px solid rgba(29,79,160,0.28)" },
// //   };
// //   return (
// //     <motion.a
// //       href={href}
// //       className={base}
// //       style={styles[variant]}
// //       whileHover={{ 
// //         scale: 1.02, 
// //         y: -1,
// //         boxShadow: variant === "primary" ? "0 8px 28px rgba(29,79,160,0.42)" : undefined,
// //         background: variant === "outline" ? "rgba(29,79,160,0.06)" : BRAND.royalLight,
// //       }}
// //       whileTap={{ scale: 0.98 }}
// //       transition={{ type: "spring", stiffness: 400, damping: 22 }}
// //     >
// //       {children}
// //       {Icon && <Icon size={15} className="flex-shrink-0" />}
// //     </motion.a>
// //   );
// // }

// // export default function AboutPreviewSection() {
// //   const sectionRef = useRef(null);

// //   return (
// //     <section
// //       ref={sectionRef}
// //       className="relative py-16 md:py-24 lg:py-28 overflow-hidden"
// //       style={{ background: "linear-gradient(160deg, #f4f8ff 0%, #fafbff 60%, #faf6ea 100%)" }}
// //     >
      
// //       {/* Background Orbs */}
// //       <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //         <div
// //           className="absolute rounded-full w-[400px] h-[400px] md:w-[700px] md:h-[700px]"
// //           style={{
// //             top: "-10%", right: "-15%",
// //             background: "radial-gradient(circle, rgba(29,79,160,0.06) 0%, transparent 70%)",
// //             filter: "blur(80px)",
// //           }}
// //         />
// //         <div
// //           className="absolute rounded-full w-[300px] h-[300px] md:w-[400px] md:h-[400px]"
// //           style={{
// //             bottom: "0%", left: "-8%",
// //             background: "radial-gradient(circle, rgba(209,161,37,0.10) 0%, transparent 70%)",
// //             filter: "blur(60px)",
// //           }}
// //         />
// //         <div
// //           className="absolute inset-0 opacity-[0.025]"
// //           style={{
// //             backgroundImage: "radial-gradient(circle, #1d4fa0 1px, transparent 1px)",
// //             backgroundSize: "36px 36px",
// //           }}
// //         />
// //       </div>

// //       <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12" style={{ zIndex: 2 }}>
// //         <div className="grid lg:grid-cols-2 gap-12 lg:gap-10 xl:gap-16 2xl:gap-24 items-center">

// //           {/* ═══ LEFT COLUMN: Visual Milestone Card ─── */}
// //           <motion.div
// //             initial={{ opacity: 0, x: -30 }}
// //             whileInView={{ opacity: 1, x: 0 }}
// //             viewport={{ once: true, margin: "-40px" }}
// //             transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
// //             className="relative w-full max-w-[540px] lg:max-w-none mx-auto order-2 lg:order-1"
// //           >
// //             {/* Decorative dashed outline border */}
// //             <div
// //               className="hidden sm:block absolute -top-5 -left-5 w-44 h-44 xl:w-56 xl:h-56 rounded-[28px] pointer-events-none"
// //               style={{ border: "2px dashed rgba(29,79,160,0.12)", zIndex: 0 }}
// //             />

// //             {/* Glowing Main Container Card */}
// //             <div
// //               className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden aspect-auto xl:aspect-[4/5] shadow-2xl w-full"
// //               style={{
// //                 background: `linear-gradient(145deg, ${BRAND.navyDark} 0%, ${BRAND.navy} 55%, ${BRAND.royalLight} 100%)`,
// //                 boxShadow: "0 24px 60px rgba(13,42,86,0.3)",
// //               }}
// //             >
// //               <div
// //                 className="absolute inset-0"
// //                 style={{
// //                   background: `
// //                     radial-gradient(ellipse at 15% 85%, rgba(209,161,37,0.24) 0%, transparent 45%),
// //                     radial-gradient(ellipse at 85% 15%, rgba(100,160,255,0.15) 0%, transparent 45%)
// //                   `,
// //                 }}
// //               />
               
// //               <div
// //                 className="absolute inset-0 opacity-[0.05]"
// //                 style={{
// //                   backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)",
// //                   backgroundSize: "22px 22px",
// //                 }}
// //               />
            
// //               <div className="absolute top-6 right-6 w-16 h-16 rounded-[14px]" style={{ border: "1.5px solid rgba(255,255,255,0.08)" }} />
// //               <div className="absolute bottom-6 left-6 w-12 h-12 rounded-[12px]" style={{ border: "1.5px solid rgba(255,255,255,0.08)" }} />

// //               {/* Inner Card Content */}
// //               <div className="relative z-10 flex flex-col items-center justify-center h-full px-5 sm:px-8 xl:px-10 py-10 lg:py-8 xl:py-12 text-center">
              
// //                 <motion.div
// //                   initial={{ scale: 0.8, opacity: 0 }}
// //                   whileInView={{ scale: 1, opacity: 1 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: 0.2, duration: 0.5 }}
// //                   className="w-16 h-16 xl:w-20 xl:h-20 rounded-[18px] xl:rounded-[22px] flex items-center justify-center mb-5 xl:mb-6"
// //                   style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(12px)", border: "1.5px solid rgba(255,255,255,0.15)" }}
// //                 >
// //                   <Users className="w-8 h-8 xl:w-10 xl:h-10 text-white/90" strokeWidth={1.5} />
// //                 </motion.div>

// //                 <motion.h3
// //                   initial={{ opacity: 0, y: 10 }}
// //                   whileInView={{ opacity: 1, y: 0 }}
// //                   viewport={{ once: true }}
// //                   className="text-white font-black text-[22px] sm:text-[24px] xl:text-[28px] leading-tight mb-2.5"
// //                   style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
// //                 >
// //                   Years of<br />Manpower Excellence
// //                 </motion.h3>
                
// //                 <motion.p
// //                   initial={{ opacity: 0 }}
// //                   whileInView={{ opacity: 1 }}
// //                   viewport={{ once: true }}
// //                   className="text-[12.5px] sm:text-[13.5px] leading-relaxed mb-6 xl:mb-8 max-w-[280px]"
// //                   style={{ color: "rgba(255,255,255,0.55)" }}
// //                 >
// //                   From strategic beginnings to Kuwait's trusted corporate labor supply partner.
// //                 </motion.p>

// //                 {/* Core Stats Grid */}
// //                 <div className="grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-[420px]">
// //                   {coreStats.map((s, i) => (
// //                     <motion.div
// //                       key={s.label}
// //                       initial={{ opacity: 0, y: 10 }}
// //                       whileInView={{ opacity: 1, y: 0 }}
// //                       viewport={{ once: true }}
// //                       transition={{ delay: 0.1 + i * 0.05 }}
// //                       className="rounded-[12px] py-2.5 sm:py-3 text-center"
// //                       style={{ background: "rgba(255,255,255,0.08)" }}
// //                     >
// //                       <div className="text-white font-black text-[17px] sm:text-[20px] leading-none">{s.value}</div>
// //                       <div className="text-[9.5px] sm:text-[10px] mt-1 font-semibold uppercase tracking-wider" style={{ color: "rgba(255,255,255,0.4)" }}>{s.label}</div>
// //                     </motion.div>
// //                   ))}
// //                 </div>

// //                 {/* Capability Timeline Wrapper */}
// //                 <div className="w-full max-w-[440px] mt-6 xl:mt-8 space-y-3 sm:space-y-3.5 border-t border-white/10 pt-5 xl:pt-6">
// //                   {milestones.map((m, i) => (
// //                     <motion.div
// //                       key={m.tag}
// //                       initial={{ opacity: 0, x: -10 }}
// //                       whileInView={{ opacity: 1, x: 0 }}
// //                       viewport={{ once: true }}
// //                       transition={{ delay: 0.2 + i * 0.05 }}
// //                       className="flex items-start gap-2.5 sm:gap-3 text-left"
// //                     >
// //                       <span
// //                         className="flex-shrink-0 text-[9.5px] sm:text-[10px] font-black px-1.5 py-[2px] rounded-md mt-[2px]"
// //                         style={{ background: "rgba(209,161,37,0.22)", color: BRAND.goldLight }}
// //                       >
// //                         {m.tag}
// //                       </span>
// //                       <span className="text-[11px] sm:text-[12px] lg:text-[11px] xl:text-[12.5px] leading-snug text-white/50">
// //                         {m.event}
// //                       </span>
// //                     </motion.div>
// //                   ))}
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Bottom Right Floating Badge */}
// //             <motion.div
// //               initial={{ opacity: 0, scale: 0.8, y: 10 }}
// //               whileInView={{ opacity: 1, scale: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ delay: 0.3, duration: 0.5 }}
// //               className="absolute -bottom-4 -right-2 sm:-right-4 rounded-[16px] p-3 sm:p-4 shadow-xl z-20"
// //               style={{
// //                 background: "rgba(255,255,255,0.96)",
// //                 border: "0.5px solid rgba(29,79,160,0.12)",
// //                 backdropFilter: "blur(16px)",
// //                 boxShadow: "0 12px 32px rgba(29,79,160,0.15)",
// //               }}
// //             >
// //               <div
// //                 className="text-[24px] sm:text-[30px] font-black leading-none"
// //                 style={{ color: BRAND.royal, fontFamily: "'Playfair Display', Georgia, serif" }}
// //               >
// //                 100%
// //               </div>
// //               <div className="text-[9.5px] sm:text-[11px] font-bold mt-[2px] text-gray-500 leading-tight">
// //                 Kuwait Labor Law<br />Compliant Agency
// //               </div>
// //             </motion.div>

// //             {/* Top Left Floating Certification Badge */}
// //             <motion.div
// //               initial={{ opacity: 0, scale: 0.8, y: -10 }}
// //               whileInView={{ opacity: 1, scale: 1, y: 0 }}
// //               viewport={{ once: true }}
// //               transition={{ delay: 0.35, duration: 0.5 }}
// //               className="absolute -top-4 -left-2 sm:-left-4 rounded-[14px] px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 z-20"
// //               style={{
// //                 background: "rgba(255,255,255,0.95)",
// //                 border: "0.5px solid rgba(29,79,160,0.1)",
// //                 backdropFilter: "blur(16px)",
// //                 boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
// //               }}
// //             >
// //               <div
// //                 className="w-6 h-6 sm:w-7 sm:h-7 rounded-[8px] flex items-center justify-center flex-shrink-0"
// //                 style={{ background: "rgba(16,185,129,0.1)" }}
// //               >
// //                 <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-500" />
// //               </div>
// //               <div>
// //                 <div className="text-[10px] sm:text-[11px] font-bold text-gray-800 leading-none">Licensed Agency</div>
// //                 <div className="text-[9px] sm:text-[10px] text-gray-400 mt-[2px]">Ministry Approved</div>
// //               </div>
// //             </motion.div>
// //           </motion.div>

// //           {/* ═══ RIGHT COLUMN: Content Text ─── */}
// //           <motion.div
// //             initial={{ opacity: 0, x: 30 }}
// //             whileInView={{ opacity: 1, x: 0 }}
// //             viewport={{ once: true, margin: "-40px" }}
// //             transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
// //             className="order-1 lg:order-2"
// //           >
// //             {/* Section Eyebrow */}
// //             <div
// //               className="inline-flex items-center gap-2 mb-4 sm:mb-5 rounded-full px-3.5 py-[6px] border text-[11px] sm:text-[12px] font-bold uppercase tracking-widest"
// //               style={{
// //                 background: "rgba(29,79,160,0.06)",
// //                 borderColor: "rgba(29,79,160,0.14)",
// //                 color: BRAND.royal,
// //               }}
// //             >
// //               <span
// //                 className="w-[6px] h-[6px] rounded-full flex-shrink-0"
// //                 style={{ background: BRAND.gold, animation: "pulse-dot 2s ease-in-out infinite" }}
// //               />
// //               About Star House Recruitment
// //             </div>

// //             {/* Main Section Title */}
// //             <h2
// //               className="font-black text-gray-900 leading-[1.15] lg:leading-[1.1] tracking-tight mb-5 sm:mb-6"
// //               style={{
// //                 fontSize: "clamp(26px, 3.8vw, 42px)",
// //                 fontFamily: "'Playfair Display', Georgia, serif",
// //               }}
// //             >
// //               Your Trusted Corporate <br className="hidden sm:inline" />
// //               <span style={{ color: BRAND.royal }}>Workforce Supply</span> Partner
// //             </h2>

// //             {/* Paragraphs */}
// //             <div className="space-y-4 mb-6 sm:mb-8 text-gray-600">
// //               <p className="text-[14.5px] sm:text-[16px] leading-relaxed">
// //                 Built to streamline bulk labor deployment, <strong className="text-gray-800 font-semibold">Star House Recruitment Company</strong> has
// //                 established itself as a trusted name in Kuwait's manpower sector. We specialize in fast-tracked recruitment, legally mobilizing fully compliant skilled and semi-skilled talent from 28+ source countries.
// //               </p>
// //               <p className="text-[14px] sm:text-[15px] leading-relaxed text-gray-500">
// //                 Operating as a licensed manpower recruitment agency in Kuwait, we handle the entire deployment lifecycle—from screening and trade testing to final on-site mobilization within 25-30 days.
// //               </p>
// //             </div>

// //             {/* Highlighted Feature Grid */}
// //             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 sm:mb-10">
// //               {highlights.map(({ icon: Icon, label, desc }, i) => (
// //                 <motion.div
// //                   key={label}
// //                   initial={{ opacity: 0, y: 8 }}
// //                   whileInView={{ opacity: 1, y: 0 }}
// //                   viewport={{ once: true }}
// //                   transition={{ delay: 0.1 + i * 0.05 }}
// //                   className="flex items-center gap-3 rounded-[14px] px-3.5 py-3.5 border transition-all duration-250 group cursor-default"
// //                   style={{
// //                     background: "rgba(255,255,255,0.75)",
// //                     borderColor: "rgba(29,79,160,0.06)",
// //                     backdropFilter: "blur(10px)",
// //                   }}
// //                   onMouseEnter={e => {
// //                     e.currentTarget.style.borderColor = "rgba(29,79,160,0.2)";
// //                     e.currentTarget.style.boxShadow = "0 4px 16px rgba(29,79,160,0.06)";
// //                   }}
// //                   onMouseLeave={e => {
// //                     e.currentTarget.style.borderColor = "rgba(29,79,160,0.06)";
// //                     e.currentTarget.style.boxShadow = "none";
// //                   }}
// //                 >
// //                   <div
// //                     className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] flex items-center justify-center flex-shrink-0 transition-colors duration-250"
// //                     style={{ background: "rgba(29,79,160,0.07)" }}
// //                   >
// //                     <Icon className="w-4 h-4 sm:w-[17px] sm:h-[17px]" style={{ color: BRAND.royal }} strokeWidth={1.8} />
// //                   </div>
// //                   <div className="min-w-0">
// //                     <div className="text-[12.5px] sm:text-[13px] font-bold text-gray-800 truncate">{label}</div>
// //                     <div className="text-[11px] sm:text-[11.5px] text-gray-400 truncate">{desc}</div>
// //                   </div>
// //                   <ChevronRight size={13} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0" style={{ color: BRAND.royal }} />
// //                 </motion.div>
// //               ))}
// //             </div>

// //             {/* CTA Action Buttons */}
// //             <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
// //               <Btn href="/about" icon={ArrowRight}>Our Track Record</Btn>
// //               <Btn href="/contact" variant="outline">Request Proposal</Btn>
// //             </div>
// //           </motion.div>

// //         </div>
// //       </div>

// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
// //         @keyframes pulse-dot {
// //           0%, 100% { transform: scale(1); opacity: 1; }
// //           50% { transform: scale(1.4); opacity: 0.5; }
// //         }
// //       `}</style>
// //     </section>
// //   );
// // }

// import { motion } from "framer-motion";
// import { ArrowRight, Award, Users, Globe, Shield, TrendingUp, ChevronRight } from "lucide-react";
// import { useRef } from "react";

// /* ─── Brand palette (matches Navbar.jsx / Footer.jsx / HeroSection.jsx / StatsSection.jsx) ───
//    One ink color carries the page, gold is used once as a signal, nothing else competes with it. */
// const BRAND = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#d1a125",
// };

// const highlights = [
//   { icon: Award,      label: "Government Licensed", desc: "Registered manpower recruitment agency" },
//   { icon: Shield,     label: "ISO 9001 Certified",   desc: "Quality-assured recruitment processes" },
//   { icon: Users,      label: "Pre-Screened Talent",  desc: "Rigorous testing & sourcing pipeline" },
//   { icon: Globe,      label: "28+ Source Countries", desc: "Global recruitment infrastructure" },
//   { icon: TrendingUp, label: "25–30 Days Delivery",  desc: "Industry-leading deployment speed" },
// ];

// const milestones = [
//   { tag: "Foundation", event: "Built to simplify bulk workforce supply for Kuwait's businesses" },
//   { tag: "Network",    event: "Grew a sourcing pipeline spanning 28+ countries" },
//   { tag: "Scale",      event: "Mobilized large-scale workforce deployments for corporate clients" },
//   { tag: "Today",      event: "20,000+ successful placements across 300+ corporate clients" },
// ];

// const coreStats = [
//   { value: "7+",   label: "Years" },
//   { value: "20K+", label: "Placed" },
//   { value: "300+", label: "Clients" },
//   { value: "100%", label: "Compliant" },
// ];

// function Btn({ children, variant = "primary", href = "#", icon: Icon }) {
//   const base =
//     "inline-flex items-center justify-center gap-2 font-bold text-[13px] sm:text-[14px] px-5 sm:px-7 py-[11px] sm:py-[13px] rounded-[10px] transition-all duration-200 cursor-pointer whitespace-nowrap w-full sm:w-auto";
//   const styles = {
//     primary: { background: BRAND.navy, color: "#fff" },
//     outline: { background: "transparent", color: BRAND.navy, border: "1.5px solid rgba(13,42,86,0.2)" },
//   };
//   return (
//     <motion.a
//       href={href}
//       className={base}
//       style={styles[variant]}
//       whileHover={{
//         background: variant === "outline" ? "rgba(13,42,86,0.05)" : BRAND.navyDark,
//       }}
//       whileTap={{ scale: 0.98 }}
//       transition={{ duration: 0.15 }}
//     >
//       {children}
//       {Icon && <Icon size={15} className="flex-shrink-0" />}
//     </motion.a>
//   );
// }

// export default function AboutPreviewSection() {
//   const sectionRef = useRef(null);

//   return (
//     <section ref={sectionRef} className="relative py-16 md:py-24 lg:py-28 bg-white">
//       <div className="max-w-[1300px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
//         <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-10 lg:gap-16 xl:gap-20 items-stretch">

//           {/* ═══ LEFT: Milestone card — same height as the text column ─── */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-40px" }}
//             transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//             className="w-full order-2 lg:order-1"
//           >
//             <div
//               className="h-full rounded-[20px] flex flex-col justify-between px-6 sm:px-9 py-9 lg:py-10"
//               style={{ background: BRAND.navyDark }}
//             >
//               <div>
//                 <h3
//                   className="text-white font-black text-[21px] sm:text-[24px] leading-tight mb-2.5"
//                   style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
//                 >
//                   Years of manpower excellence
//                 </h3>
//                 <p
//                   className="text-[12.5px] sm:text-[13px] leading-relaxed max-w-[320px]"
//                   style={{ color: "rgba(255,255,255,0.5)" }}
//                 >
//                   From strategic beginnings to Kuwait's trusted corporate labor
//                   supply partner.
//                 </p>
//               </div>

//               {/* Core stats — 4 up, includes the compliance figure */}
//               <div className="grid grid-cols-2 gap-px my-8 rounded-[12px] overflow-hidden" style={{ background: "rgba(255,255,255,0.08)" }}>
//                 {coreStats.map((s) => (
//                   <div key={s.label} className="py-4 px-3 text-center" style={{ background: BRAND.navyDark }}>
//                     <div className="text-white font-black text-[19px] sm:text-[22px] leading-none">{s.value}</div>
//                     <div className="text-[9.5px] mt-1.5 font-semibold" style={{ color: "rgba(255,255,255,0.4)" }}>
//                       {s.label}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Milestones */}
//               <div className="space-y-3.5 border-t pt-6" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
//                 {milestones.map((m) => (
//                   <div key={m.tag} className="flex items-baseline gap-3">
//                     <span className="flex-shrink-0 text-[10px] font-bold w-[68px]" style={{ color: BRAND.gold }}>
//                       {m.tag}
//                     </span>
//                     <span className="text-[12px] sm:text-[12.5px] leading-snug" style={{ color: "rgba(255,255,255,0.55)" }}>
//                       {m.event}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>

//           {/* ═══ RIGHT: Content ─── */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-40px" }}
//             transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//             className="order-1 lg:order-2 flex flex-col"
//           >
//             <p className="text-[12.5px] font-semibold mb-4" style={{ color: BRAND.royal }}>
//               About Star House Recruitment
//             </p>

//             <h2
//               className="font-black text-gray-900 leading-[1.15] tracking-tight mb-5 sm:mb-6"
//               style={{
//                 fontSize: "clamp(26px, 3.6vw, 40px)",
//                 fontFamily: "'Playfair Display', Georgia, serif",
//               }}
//             >
//               Your trusted corporate workforce supply partner
//             </h2>

//             <div className="space-y-4 mb-8 text-gray-600">
//               <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed">
//                 Built to streamline bulk labor deployment, Star House
//                 Recruitment Company has established itself as a trusted name
//                 in Kuwait's manpower sector. We specialize in fast-tracked
//                 recruitment, legally mobilizing fully compliant skilled and
//                 semi-skilled talent from 28+ source countries.
//               </p>
//               <p className="text-[14px] sm:text-[15px] leading-relaxed text-gray-500">
//                 Operating as a licensed manpower recruitment agency in
//                 Kuwait, we handle the entire deployment lifecycle — from
//                 screening and trade testing to final on-site mobilization
//                 within 25–30 days.
//               </p>
//             </div>

//             {/* Highlights — plain rows, one icon color */}
//             <div className="mb-9 divide-y" style={{ borderColor: "rgba(13,42,86,0.08)" }}>
//               {highlights.map(({ icon: Icon, label, desc }) => (
//                 <div
//                   key={label}
//                   className="flex items-center gap-3.5 py-3.5 group"
//                   style={{ borderColor: "rgba(13,42,86,0.08)" }}
//                 >
//                   <Icon className="w-[18px] h-[18px] flex-shrink-0" style={{ color: BRAND.navy }} strokeWidth={1.6} />
//                   <div className="min-w-0 flex-1">
//                     <span className="text-[13.5px] font-bold text-gray-800">{label}</span>
//                     <span className="text-[12.5px] text-gray-400"> — {desc}</span>
//                   </div>
//                   <ChevronRight
//                     size={14}
//                     className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
//                     style={{ color: BRAND.royal }}
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-auto">
//               <Btn href="/about" icon={ArrowRight}>Our Track Record</Btn>
//               <Btn href="/contact" variant="outline">Request Proposal</Btn>
//             </div>
//           </motion.div>

//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
//       `}</style>
//     </section>
//   );
// }

// import { motion } from "framer-motion";
// import { ArrowRight, Award, Users, Globe, Shield, TrendingUp, ChevronRight } from "lucide-react";
// import { useRef } from "react";
// import person from "../../assets/person.jpg"

// /* ─── Brand palette ─── */
// const BRAND = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#d1a125",
// };

// const highlights = [
//   { icon: Award, label: "Government Licensed", desc: "Registered manpower recruitment agency" },
//   { icon: Shield, label: "ISO 9001 Certified", desc: "Quality-assured recruitment processes" },
//   { icon: Users, label: "Pre-Screened Talent", desc: "Rigorous testing & sourcing pipeline" },
//   { icon: Globe, label: "28+ Source Countries", desc: "Global recruitment infrastructure" },
//   { icon: TrendingUp, label: "25–30 Days Delivery", desc: "Industry-leading deployment speed" },
// ];

// const milestones = [
//   { tag: "Foundation", event: "Built to simplify bulk workforce supply for Kuwait's businesses" },
//   { tag: "Network", event: "Grew a sourcing pipeline spanning 28+ countries" },
//   { tag: "Scale", event: "Mobilized large-scale workforce deployments for corporate clients" },
//   { tag: "Today", event: "20,000+ successful placements across 300+ corporate clients" },
// ];

// const coreStats = [
//   { value: "7+", label: "Years" },
//   { value: "20K+", label: "Placed" },
//   { value: "300+", label: "Clients" },
//   { value: "100%", label: "Compliant" },
// ];

// function Btn({ children, variant = "primary", href = "#", icon: Icon }) {
//   const base =
//     "inline-flex items-center justify-center gap-2 font-bold text-[13px] sm:text-[14px] px-5 sm:px-7 py-[11px] sm:py-[13px] rounded-[10px] transition-all duration-200 cursor-pointer whitespace-nowrap w-full sm:w-auto";
//   const styles = {
//     primary: { background: BRAND.navy, color: "#fff" },
//     outline: { background: "transparent", color: BRAND.navy, border: "1.5px solid rgba(13,42,86,0.2)" },
//   };

//   return (
//     <motion.a
//       href={href}
//       className={base}
//       style={styles[variant]}
//       whileHover={{
//         background: variant === "outline" ? "rgba(13,42,86,0.05)" : BRAND.navyDark,
//       }}
//       whileTap={{ scale: 0.98 }}
//       transition={{ duration: 0.15 }}
//     >
//       {children}
//       {Icon && <Icon size={15} className="flex-shrink-0" />}
//     </motion.a>

//     <img src={person} alt="" />
//   );
// }



// export default function AboutPreviewSection() {
//   const sectionRef = useRef(null);

//   return (
//     <section ref={sectionRef} className="relative py-12 md:py-18 lg:py-20 bg-white">
//       <div className="max-w-[1300px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
//         <div className="grid lg:grid-cols-[minmax(0,420px)_1fr] gap-10 lg:gap-16 xl:gap-20 items-stretch">

//           {/* ═══ LEFT: Milestone card ═══ */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-40px" }}
//             transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
//             className="w-full order-2 lg:order-1"
//           >
//             <div
//               className="h-full rounded-[20px] flex flex-col justify-between px-6 sm:px-9 py-8 lg:py-9"
//               style={{ background: BRAND.navyDark }}
//             >
//               <div>
//                 <h3
//                   className="text-white font-black text-[21px] sm:text-[24px] leading-tight mb-2.5 font-playfair"
//                 >
//                   Years of manpower excellence
//                 </h3>
//                 <p
//                   className="text-[12.5px] sm:text-[13px] leading-relaxed max-w-[320px]"
//                   style={{ color: "rgba(255,255,255,0.5)" }}
//                 >
//                   From strategic beginnings to Kuwait's trusted corporate labor
//                   supply partner.
//                 </p>
//               </div>

//               {/* Core stats */}
//               <div
//                 className="grid grid-cols-2 gap-px my-6 rounded-[12px] overflow-hidden"
//                 style={{ background: "rgba(255,255,255,0.08)" }}
//               >
//                 {coreStats.map((s) => (
//                   <div key={s.label} className="py-3.5 px-3 text-center" style={{ background: BRAND.navyDark }}>
//                     <div className="text-white font-black text-[19px] sm:text-[22px] leading-none">{s.value}</div>
//                     <div className="text-[9.5px] mt-1.5 font-semibold" style={{ color: "rgba(255,255,255,0.4)" }}>
//                       {s.label}
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Milestones */}
//               <div className="space-y-3 border-t pt-5" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
//                 {milestones.map((m) => (
//                   <div key={m.tag} className="flex items-baseline gap-3">
//                     <span className="flex-shrink-0 text-[10px] font-bold w-[68px]" style={{ color: BRAND.gold }}>
//                       {m.tag}
//                     </span>
//                     <span className="text-[12px] sm:text-[12.5px] leading-snug" style={{ color: "rgba(255,255,255,0.55)" }}>
//                       {m.event}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </motion.div>

//           {/* ═══ RIGHT: Content ═══ */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-40px" }}
//             transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
//             className="order-1 lg:order-2 flex flex-col"
//           >
//             <p className="text-[12.5px] font-semibold mb-3" style={{ color: BRAND.royal }}>
//               About Star House Recruitment
//             </p>

//             <h2
//               className="font-black text-gray-900 leading-[1.15] tracking-tight mb-4 sm:mb-5 font-playfair"
//               style={{ fontSize: "clamp(26px, 3.6vw, 40px)" }}
//             >
//               Your trusted corporate workforce supply partner
//             </h2>

//             <div className="space-y-3.5 mb-6 text-gray-600">
//               <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed">
//                 Built to streamline bulk labor deployment, Star House
//                 Recruitment Company has established itself as a trusted name
//                 in Kuwait's manpower sector. We specialize in fast-tracked
//                 recruitment, legally mobilizing fully compliant skilled and
//                 semi-skilled talent from 28+ source countries.
//               </p>
//               <p className="text-[14px] sm:text-[15px] leading-relaxed text-gray-500">
//                 Operating as a licensed manpower recruitment agency in
//                 Kuwait, we handle the entire deployment lifecycle — from
//                 screening and trade testing to final on-site mobilization
//                 within 25–30 days.
//               </p>
//             </div>

//             {/* Highlights */}
//             <div className="mb-7 divide-y" style={{ borderColor: "rgba(13,42,86,0.08)" }}>
//               {highlights.map(({ icon: Icon, label, desc }) => (
//                 <div
//                   key={label}
//                   className="flex items-center gap-3.5 py-3 group"
//                   style={{ borderColor: "rgba(13,42,86,0.08)" }}
//                 >
//                   <Icon className="w-[18px] h-[18px] flex-shrink-0" style={{ color: BRAND.navy }} strokeWidth={1.6} />
//                   <div className="min-w-0 flex-1">
//                     <span className="text-[13.5px] font-bold text-gray-800">{label}</span>
//                     <span className="text-[12.5px] text-gray-400"> — {desc}</span>
//                   </div>
//                   <ChevronRight
//                     size={14}
//                     className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0"
//                     style={{ color: BRAND.royal }}
//                   />
//                 </div>
//               ))}
//             </div>

//             <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mt-auto">
//               <Btn href="/about" icon={ArrowRight}>Our Track Record</Btn>
//               <Btn href="/contact" variant="outline">Request Proposal</Btn>
//             </div>
//           </motion.div>

//         </div>
//       </div>

//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
//         .font-playfair { font-family: 'Playfair Display', Georgia, serif; }
//       `}</style>
//     </section>
//   );
// }


import { motion, MotionConfig } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Users,
  Globe,
  Shield,
  TrendingUp,
} from "lucide-react";

// Director image
import directorImg from "../../assets/person.jpg";

/* ─── Brand palette ─── */
const BRAND = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  gold: "#d1a125",
  mist: "#f3f6fb",
};

const EASE = [0.22, 1, 0.36, 1];

const highlights = [
  { icon: Award, label: "Government licensed", desc: "Registered manpower recruitment agency" },
  { icon: Shield, label: "ISO 9001 certified", desc: "Quality-assured recruitment processes" },
  { icon: Users, label: "Pre-screened talent", desc: "Rigorous testing and sourcing pipeline" },
  { icon: Globe, label: "28+ source countries", desc: "Global recruitment infrastructure" },
  { icon: TrendingUp, label: "25–30 days delivery", desc: "Industry-leading deployment speed" },
];

const milestones = [
  { tag: "Foundation", event: "Built to simplify bulk workforce supply for Kuwait's businesses." },
  { tag: "Network", event: "Grew a sourcing pipeline spanning 28+ countries." },
  { tag: "Scale", event: "Mobilized large-scale deployments for corporate clients." },
  { tag: "Today", event: "20,000+ placements across 300+ corporate clients." },
];

const coreStats = [
  { value: "7+", label: "Years" },
  { value: "20K+", label: "Placed" },
  { value: "300+", label: "Clients" },
  { value: "100%", label: "Compliant" },
];

/* ─── Button ─── */
function Btn({ to, children, variant = "primary", icon: Icon }) {
  const base =
    "group inline-flex w-full items-center justify-center gap-2 rounded-md px-6 py-3.5 text-[14px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0] sm:w-auto sm:px-7";
  const styles =
    variant === "primary"
      ? "bg-[#0d2a56] text-white hover:bg-[#081a38]"
      : "border border-[#0d2a56]/25 text-[#0d2a56] hover:border-[#0d2a56] hover:bg-[#0d2a56]/5";

  return (
    <Link to={to} className={`${base} ${styles}`}>
      {children}
      {Icon && (
        <Icon
          size={15}
          className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

/* ─── Section ─── */
export default function AboutPreviewSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative bg-white py-12 sm:py-16 lg:py-24" aria-labelledby="about-heading">
        <div className="mx-auto max-w-[1300px] px-4 sm:px-6 md:px-8 lg:px-10">
          <div className="grid items-stretch gap-10 lg:grid-cols-[minmax(0,430px)_1fr] lg:gap-16 xl:gap-20">
            {/* ═══ LEFT: Director + track record ═══ */}
            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="order-2 w-full lg:order-1"
              aria-label="Leadership and track record"
            >
              <div
                className="flex h-full flex-col rounded-xl p-6 sm:p-8 lg:p-9"
                style={{ background: BRAND.navyDark }}
              >
                {/* Director */}
                <figure className="flex items-center gap-4 border-b border-white/10 pb-6 sm:gap-5">
                  <img
                    src={directorImg}
                    alt="Director Name, Managing Director"
                    width={80}
                    height={80}
                    loading="lazy"
                    className="h-[72px] w-[72px] flex-shrink-0 rounded-full border-2 object-cover object-top sm:h-20 sm:w-20"
                    style={{ borderColor: BRAND.gold }}
                  />
                  <figcaption className="min-w-0">
                    <p className="font-display text-[18px] font-semibold leading-tight text-white sm:text-[20px]">
                      AHMED MI DAWOUD
                    </p>
                    <p className="mt-1 text-[13px] font-medium" style={{ color: BRAND.gold }}>
                      Managing Director
                    </p>
                  </figcaption>
                </figure>

                <blockquote className="mt-6 border-l-2 pl-4" style={{ borderColor: BRAND.gold }}>
                  <p className="font-display text-[clamp(1.0625rem,0.95rem+0.5vw,1.25rem)] leading-snug text-white">
                    Building workforce trust across borders.
                  </p>
                  <p className="mt-2 max-w-[34ch] text-[13.5px] leading-relaxed text-slate-400">
                    From strategic beginnings to Kuwait's trusted corporate labor supply partner.
                  </p>
                </blockquote>

                {/* Stats */}
                <dl className="my-7 grid grid-cols-4 divide-x divide-white/10 rounded-lg border border-white/10 bg-white/[0.03]">
                  {coreStats.map((s) => (
                    <div key={s.label} className="px-1 py-4 text-center">
                      <dd className="font-display text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] font-semibold leading-none text-white">
                        {s.value}
                      </dd>
                      <dt className="mt-2 text-[11px] font-medium text-slate-400">{s.label}</dt>
                    </div>
                  ))}
                </dl>

                {/* Timeline */}
                <ol className="mt-auto space-y-5 border-t border-white/10 pt-6">
                  {milestones.map((m, i) => (
                    <li key={m.tag} className="relative flex gap-4">
                      <span className="relative flex w-3 flex-shrink-0 justify-center" aria-hidden="true">
                        {i < milestones.length - 1 && (
                          <span className="absolute left-1/2 top-3 h-[calc(100%+1.25rem)] w-px -translate-x-1/2 bg-white/15" />
                        )}
                        <span
                          className="relative mt-1 h-2.5 w-2.5 rounded-full"
                          style={{ background: i === milestones.length - 1 ? BRAND.gold : BRAND.navyDark, border: `1.5px solid ${BRAND.gold}` }}
                        />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold" style={{ color: BRAND.gold }}>
                          {m.tag}
                        </p>
                        <p className="mt-0.5 text-[13.5px] leading-snug text-slate-300">{m.event}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.aside>

            {/* ═══ RIGHT: Content ═══ */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
              className="order-1 flex flex-col justify-center lg:order-2"
            >
              <p className="mb-3 text-[13px] font-semibold uppercase tracking-wider" style={{ color: BRAND.royal }}>
                About Star House Recruitment
              </p>

              <h2
                id="about-heading"
                className="font-display mb-5 max-w-[22ch] font-semibold leading-[1.12] tracking-tight"
                style={{ fontSize: "clamp(1.75rem, 1.1rem + 2.6vw, 2.75rem)", color: BRAND.navy }}
              >
                Your trusted corporate workforce supply partner
              </h2>

              <div className="mb-8 max-w-[62ch] space-y-4">
                <p className="text-[15px] leading-[1.75] text-slate-700 sm:text-[16px]">
                  Star House Recruitment Company streamlines bulk labor deployment and has
                  established itself as a trusted name in Kuwait's manpower sector. We specialize
                  in fast-tracked recruitment, legally mobilizing fully compliant skilled and
                  semi-skilled talent from 28+ source countries.
                </p>
                <p className="text-[14.5px] leading-[1.75] text-slate-500 sm:text-[15px]">
                  As a licensed manpower recruitment agency in Kuwait, we manage the entire
                  deployment lifecycle: screening, trade testing and final on-site mobilization
                  within 25–30 days.
                </p>
              </div>

              {/* Credentials */}
              <ul className="mb-9 divide-y divide-slate-200 border-y border-slate-200">
                {highlights.map(({ icon: Icon, label, desc }) => (
                  <li key={label} className="flex items-start gap-4 py-4">
                    <span
                      className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md"
                      style={{ background: BRAND.mist }}
                    >
                      <Icon className="h-[18px] w-[18px]" style={{ color: BRAND.navy }} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[14.5px] font-semibold leading-snug" style={{ color: BRAND.navy }}>
                        {label}
                      </p>
                      <p className="mt-0.5 text-[13.5px] leading-snug text-slate-500">{desc}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <Btn to="/about" icon={ArrowRight}>
                  See our track record
                </Btn>
                <Btn to="/contact" variant="outline">
                  Request a proposal
                </Btn>
              </div>
            </motion.div>
          </div>
        </div>

        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&display=swap');
          .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
        `}</style>
      </section>
    </MotionConfig>
  );
}