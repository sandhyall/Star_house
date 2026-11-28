// // import { useRef, useEffect, useState } from "react";
// // import { motion, useInView, useMotionValue, animate } from "framer-motion";
// // import {
// //   Users, Award, Globe, Target, Eye, Heart,
// //   Linkedin, ShieldCheck, ChevronRight, Download, Phone, Mail, MapPin
// // } from "lucide-react";
// // import Navbar from "../components/layout/Navbar";
// // import Footer from "../components/layout/Footer";
// // import Container from "../components/ui/Container";
// // import Button from "../components/ui/Button";
// // import SectionHeading from "../components/ui/SectionHeading";
// // import { clientsData as partners } from "../mockData";

// // const EASE = [0.22, 1, 0.36, 1];
// // const BLUE = "#154895";
// // const RED  = "#e62224";
// // const GOLD = "#C9A84C";

// // const ANIM_CSS = `
// //   @keyframes floatY {
// //     0%,100% { transform: translateY(0px); }
// //     50%      { transform: translateY(-10px); }
// //   }
// //   @keyframes floatX {
// //     0%,100% { transform: translateX(0px); }
// //     50%      { transform: translateX(8px); }
// //   }
// //   @keyframes spin-slow {
// //     to { transform: rotate(360deg); }
// //   }
// //   @keyframes pulse-ring {
// //     0%   { transform: scale(1);    opacity: .5; }
// //     100% { transform: scale(1.6);  opacity: 0;  }
// //   }
// //   @keyframes shimmer {
// //     0%   { background-position: -200% center; }
// //     100% { background-position:  200% center; }
// //   }
// //   @keyframes orb1 {
// //     0%,100%{ transform:scale(1) translate(0,0); }
// //     50%    { transform:scale(1.2) translate(20px,-14px); }
// //   }
// //   @keyframes orb2 {
// //     0%,100%{ transform:scale(1.15) translate(0,0); }
// //     50%    { transform:scale(.85) translate(-18px,12px); }
// //   }
// //   @keyframes blob1 {
// //     0%,100%{ transform:scale(1) translate(0,0); opacity:.08; }
// //     50%    { transform:scale(1.18) translate(22px,-16px); opacity:.14; }
// //   }
// //   @keyframes blob2 {
// //     0%,100%{ transform:scale(1.1) translate(0,0); opacity:.06; }
// //     50%    { transform:scale(.9) translate(-18px,12px); opacity:.11; }
// //   }

// //   .float-y   { animation: floatY 5s ease-in-out infinite; }
// //   .float-x   { animation: floatX 7s ease-in-out infinite; }
// //   .spin-slow { animation: spin-slow 18s linear infinite; }
// //   .orb1      { animation: orb1 8s ease-in-out infinite; }
// //   .orb2      { animation: orb2 11s ease-in-out infinite; }
// //   .blob1     { animation: blob1 9s ease-in-out infinite; }
// //   .blob2     { animation: blob2 12s ease-in-out infinite; }

// //   .ring-spin-cw  { animation: spin-slow 22s linear infinite; }
// //   .ring-spin-ccw { animation: spin-slow 28s linear infinite reverse; }
// //   .badge-float   { animation: floatY 4s ease-in-out infinite; }

// //   .shimmer-text {
// //     background: linear-gradient(90deg,#fff 0%,rgba(255,255,255,.4) 40%,#fff 60%,rgba(255,255,255,.4) 100%);
// //     background-size: 200% auto;
// //     -webkit-background-clip: text;
// //     -webkit-text-fill-color: transparent;
// //     background-clip: text;
// //     animation: shimmer 3.5s linear infinite;
// //   }

// //   .stat-num {
// //     display:inline-block;
// //     background: linear-gradient(90deg,#fff 0%,rgba(255,255,255,.55) 40%,#fff 60%);
// //     background-size:200% auto;
// //     -webkit-background-clip:text;
// //     -webkit-text-fill-color:transparent;
// //     background-clip:text;
// //     animation: shimmer 2.5s linear infinite;
// //   }

// //   /* Glass card */
// //   .glass-card {
// //     background: rgba(255,255,255,0.72);
// //     backdrop-filter: blur(18px);
// //     -webkit-backdrop-filter: blur(18px);
// //     border: 1px solid rgba(21,72,149,0.10);
// //     box-shadow: 0 2px 24px rgba(21,72,149,0.06);
// //     transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s;
// //   }
// //   .glass-card:hover {
// //     transform: translateY(-6px);
// //     box-shadow: 0 20px 48px rgba(21,72,149,0.14);
// //   }

// //   /* MVV top bar */
// //   .mvv-bar {
// //     position:absolute; top:0; left:0; right:0; height:3px;
// //     border-radius:16px 16px 0 0;
// //     transform: scaleX(0); transform-origin: left;
// //     transition: transform .45s cubic-bezier(.22,1,.36,1);
// //   }
// //   .mvv-wrap:hover .mvv-bar { transform: scaleX(1); }
// //   .mvv-wrap .mvv-icon { transition: transform .35s cubic-bezier(.22,1,.36,1); }
// //   .mvv-wrap:hover .mvv-icon { transform: scale(1.12) rotate(-4deg); }

// //   /* TL pulse */
// //   .tl-dot-wrap { position:relative; display:flex; align-items:center; justify-content:center; }
// //   .tl-dot-wrap::before {
// //     content:''; position:absolute;
// //     width:28px; height:28px; border-radius:50%;
// //     background: rgba(21,72,149,0.22);
// //     animation: pulse-ring 1.8s ease-out infinite;
// //   }

// //   .partner-chip {
// //     transition: transform .28s cubic-bezier(.22,1,.36,1), box-shadow .28s;
// //   }
// //   .partner-chip:hover {
// //     transform: translateY(-4px) scale(1.04);
// //     box-shadow: 0 10px 28px rgba(21,72,149,0.12);
// //   }

// //   .team-card .avatar-ring {
// //     transition: box-shadow .3s;
// //   }
// //   .team-card:hover .avatar-ring {
// //     box-shadow: 0 0 0 3px rgba(21,72,149,0.22);
// //   }
// // `;

// // /* ─── CountUp ─── */
// // function CountUp({ value, suffix, inView }) {
// //   const count = useMotionValue(0);
// //   const ref = useRef(null);
// //   useEffect(() => {
// //     if (!inView) return;
// //     const c = animate(count, value, { duration: 2.2, ease: [0.16, 1, 0.3, 1] });
// //     return c.stop;
// //   }, [inView, value, count]);
// //   useEffect(() => {
// //     return count.on("change", (v) => {
// //       if (ref.current) ref.current.textContent = Math.round(v).toLocaleString() + suffix;
// //     });
// //   }, [count, suffix]);
// //   return <span ref={ref} className="stat-num text-5xl font-black tabular-nums">0{suffix}</span>;
// // }

// // /* ═══════════════════════════════
// //    1. HERO
// // ═══════════════════════════════ */
// // function PageHero() {
// //   return (
// //     <section className="relative pt-16 pb-16 overflow-hidden"
// //       style={{ background: `linear-gradient(135deg, ${BLUE} 0%, #0d2f6b 55%, #091d46 100%)` }}>
// //       <style>{ANIM_CSS}</style>

// //       {/* Background blobs */}
// //       <div className="absolute inset-0 overflow-hidden pointer-events-none">
// //         <div className="blob1 absolute -top-32 -left-32 w-[560px] h-[560px] rounded-full blur-3xl"
// //           style={{ background: "#6b9fff" }} />
// //         <div className="blob2 absolute -bottom-40 -right-32 w-[480px] h-[480px] rounded-full blur-3xl"
// //           style={{ background: RED }} />
// //         <div className="absolute inset-0 opacity-[0.035]"
// //           style={{ backgroundImage:"radial-gradient(circle,white 1px,transparent 1px)", backgroundSize:"28px 28px" }} />
// //         <div className="ring-spin-cw  absolute top-10 right-20 w-64 h-64 border-2 border-dashed border-white/[.09] rounded-full" />
// //         <div className="ring-spin-ccw absolute bottom-10 left-14 w-40 h-40 border-2 border-dashed border-white/[.09] rounded-full" />
// //       </div>

// //       <Container className="relative z-10">
// //         {/* Breadcrumb */}
// //         <motion.div
// //           initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
// //           transition={{ duration:.5 }}
// //           className="flex items-center gap-2 mb-8 text-sm text-white/50 font-medium"
// //         >
// //           <a href="/" className="hover:text-white/80 transition-colors">Home</a>
// //           <ChevronRight size={14} className="text-white/30" />
// //           <span className="text-white/80">About Us</span>
// //         </motion.div>

// //         <motion.h1
// //           initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
// //           transition={{ delay:.1, duration:.7, ease:EASE }}
// //           className="shimmer-text text-5xl xl:text-6xl font-black leading-[1.08] tracking-tight mb-6 max-w-3xl"
// //         >
// //           About Asliya Manpower Supply
// //         </motion.h1>

// //         <motion.p
// //           initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
// //           transition={{ delay:.25, duration:.6 }}
// //           className="text-white/70 text-lg leading-relaxed max-w-xl mb-8"
// //         >
// //           7 years of delivering pre-screened talent from 28+ countries to Qatar's top companies — fast, compliant, and at scale.
// //         </motion.p>

// //         <motion.div className="flex flex-wrap gap-3"
// //           initial="hidden" animate="visible"
// //           variants={{ visible:{ transition:{ staggerChildren:.1, delayChildren:.5 } } }}
// //         >
// //           {[
// //             { icon:Award,  label:"Ministry of Labor Licensed #618" },
// //             { icon:Globe,  label:"28+ Countries" },
// //             { icon:Users,  label:"20,000+ Deployed" },
// //           ].map(({ icon:Icon, label }) => (
// //             <motion.div key={label}
// //               variants={{ hidden:{ opacity:0, scale:.8, y:6 }, visible:{ opacity:1, scale:1, y:0 } }}
// //               transition={{ type:"spring", stiffness:260, damping:20 }}
// //               className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-white/85"
// //               style={{ background:"rgba(255,255,255,0.10)", border:"1px solid rgba(255,255,255,0.18)" }}
// //             >
// //               <Icon size={13} style={{ color:RED }} />{label}
// //             </motion.div>
// //           ))}
// //         </motion.div>
// //       </Container>

// //       {/* Wave */}
// //       <div className="absolute bottom-0 left-0 right-0">
// //         <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
// //           <path d="M0 60V30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0Z" fill="#f4f8ff" />
// //         </svg>
// //       </div>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    2. WHO WE ARE
// // ═══════════════════════════════ */
// // const highlights = [
// //   { icon:Award,      label:"Ministry of Labor Qatar — License #618" },
// //   { icon:ShieldCheck,label:"Supreme Committee Approved" },
// //   { icon:Globe,      label:"28+ Countries" },
// //   { icon:Users,      label:"20,000+ Deployed" },
// // ];

// // function WhoWeAre() {
// //   return (
// //     <section className="py-28 overflow-hidden" style={{ background:"#f4f8ff" }}>
// //       <Container>
// //         <div className="grid lg:grid-cols-2 gap-20 items-center">

// //           {/* LEFT visual */}
// //           <motion.div
// //             initial={{ opacity:0, x:-40 }}
// //             whileInView={{ opacity:1, x:0 }}
// //             viewport={{ once:true, margin:"-80px" }}
// //             transition={{ duration:.8, ease:EASE }}
// //             className="relative"
// //           >
// //             <div className="ring-spin-ccw absolute -top-6 -left-6 w-full h-full border-2 border-dashed rounded-3xl -z-10"
// //               style={{ borderColor:"rgba(21,72,149,0.14)" }} />

// //             <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl"
// //               style={{ background:`linear-gradient(135deg, ${BLUE} 0%, #0d2f6b 100%)`, boxShadow:`0 30px 80px rgba(21,72,149,0.28)` }}>
// //               <div className="absolute inset-0" style={{
// //                 backgroundImage:`radial-gradient(circle at 20% 80%,rgba(230,34,36,.28) 0%,transparent 45%),
// //                                  radial-gradient(circle at 80% 20%,rgba(107,159,255,.12) 0%,transparent 40%)`
// //               }} />
// //               <div className="float-x absolute top-8 right-8 w-20 h-20 rounded-2xl border"
// //                 style={{ borderColor:"rgba(255,255,255,0.15)" }} />
// //               <div className="float-y absolute bottom-10 left-8 w-14 h-14 rounded-xl border"
// //                 style={{ borderColor:"rgba(255,255,255,0.12)" }} />

// //               <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
// //                 <motion.div
// //                   initial={{ opacity:0, y:-12 }} whileInView={{ opacity:1, y:0 }}
// //                   viewport={{ once:true }} transition={{ delay:.3, duration:.6, ease:EASE }}
// //                   className="rounded-2xl px-6 py-2 mb-8"
// //                   style={{ background:"rgba(255,255,255,0.10)", border:"1px solid rgba(255,255,255,0.18)" }}
// //                 >
// //                   <span className="text-sm font-semibold tracking-widest uppercase text-white/80">Est. 2018 · Doha, Qatar</span>
// //                 </motion.div>

// //                 <motion.div
// //                   initial={{ scale:.7, opacity:0 }} whileInView={{ scale:1, opacity:1 }}
// //                   viewport={{ once:true }} transition={{ delay:.45, type:"spring", stiffness:200, damping:16 }}
// //                   className="w-24 h-24 rounded-3xl flex items-center justify-center mb-8"
// //                   style={{ background:"rgba(255,255,255,0.12)", border:"1px solid rgba(255,255,255,0.18)" }}
// //                 >
// //                   <Users size={44} className="text-white" />
// //                 </motion.div>

// //                 <h3 className="text-white text-2xl font-black mb-3 leading-tight">
// //                   Qatar's Trusted<br />Manpower Partner
// //                 </h3>
// //                 <p className="text-white/60 text-sm leading-relaxed max-w-[220px]">
// //                   From local staffing to 4,000-worker deployments — we deliver every time
// //                 </p>
// //               </div>
// //             </div>

// //             {/* Floating badge */}
// //             <motion.div
// //               initial={{ opacity:0, scale:.8, rotate:-6 }}
// //               whileInView={{ opacity:1, scale:1, rotate:0 }}
// //               viewport={{ once:true }}
// //               transition={{ delay:.5, duration:.6, ease:EASE }}
// //               className="badge-float absolute -bottom-6 -right-6 bg-white rounded-2xl px-6 py-4 shadow-2xl"
// //               style={{ border:"1px solid rgba(21,72,149,0.10)", boxShadow:"0 16px 48px rgba(21,72,149,0.14)" }}
// //             >
// //               <div className="text-3xl font-black" style={{ color:BLUE }}>7+ Years</div>
// //               <div className="text-sm font-semibold text-gray-400 mt-0.5">Proven Expertise in Qatar</div>
// //             </motion.div>
// //           </motion.div>

// //           {/* RIGHT content */}
// //           <motion.div
// //             initial={{ opacity:0, x:40 }}
// //             whileInView={{ opacity:1, x:0 }}
// //             viewport={{ once:true, margin:"-80px" }}
// //             transition={{ duration:.8, ease:EASE }}
// //           >
// //             <p className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color:RED }}>Who We Are</p>
// //             <h2 className="text-4xl xl:text-5xl font-black text-gray-900 leading-tight mb-6">
// //               Fast, Reliable &amp;<br />Risk-Free Recruitment
// //             </h2>
// //             <p className="text-gray-500 text-lg leading-relaxed mb-5">
// //               Asliya Manpower Supply W.L.L is a Qatar-based recruitment company trusted by the country's top organizations since 2018. We specialize in sourcing, screening, and deploying skilled and semi-skilled talent from 28+ countries across Asia, Africa, Europe, and the Middle East.
// //             </p>
// //             <p className="text-gray-500 leading-relaxed mb-10">
// //               Licensed by the Ministry of Labor Qatar (License #618) and approved by the Supreme Committee for Delivery & Legacy as a FIFA supplier, we have completed 20,000+ successful deployments for 300+ corporate clients — including single campaigns of 4,000 workers — all within our industry-leading 25–40 day timeline.
// //             </p>

// //             <motion.div className="flex flex-wrap gap-3 mb-10"
// //               initial="hidden" whileInView="visible" viewport={{ once:true }}
// //               variants={{ visible:{ transition:{ staggerChildren:.1, delayChildren:.1 } } }}
// //             >
// //               {highlights.map(({ icon:Icon, label }) => (
// //                 <motion.div key={label}
// //                   variants={{ hidden:{ opacity:0, scale:.75, y:8 }, visible:{ opacity:1, scale:1, y:0 } }}
// //                   transition={{ type:"spring", stiffness:260, damping:20 }}
// //                   className="flex items-center gap-2.5 rounded-full px-5 py-2.5"
// //                   style={{ background:"rgba(21,72,149,0.07)", border:"1px solid rgba(21,72,149,0.14)" }}
// //                 >
// //                   <Icon size={15} style={{ color:BLUE }} />
// //                   <span className="text-sm font-semibold" style={{ color:BLUE }}>{label}</span>
// //                 </motion.div>
// //               ))}
// //             </motion.div>

// //             <Button variant="primary" size="lg" icon={Download} iconPosition="left">
// //               Download Company Profile
// //             </Button>
// //           </motion.div>
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    3. MISSION VISION VALUES
// // ═══════════════════════════════ */
// // const mvv = [
// //   {
// //     icon:Target, title:"Our Mission",
// //     body:"To deliver fast, reliable, and compliant recruitment solutions for businesses across Qatar and beyond — connecting the right talent to the right opportunities within 25–40 days, every time.",
// //     barFrom:BLUE, barTo:"#0d2f6b",
// //     iconBg:"rgba(21,72,149,0.08)", iconColor:BLUE,
// //   },
// //   {
// //     icon:Eye, title:"Our Vision",
// //     body:"To become Qatar's most trusted manpower partner — recognized for speed, scale, and ethical recruitment that benefits employers, workers, and communities across 28+ countries.",
// //     barFrom:RED, barTo:"#b81a1c",
// //     iconBg:"rgba(230,34,36,0.08)", iconColor:RED,
// //   },
// //   {
// //     icon:Heart, title:"Our Values",
// //     body:"Zero exploitation. Full transparency. Strict compliance with Qatar Labor Law and international standards. Unwavering commitment to quality at every level of scale — from 10 hires to 4,000.",
// //     barFrom:GOLD, barTo:"#a8893a",
// //     iconBg:"rgba(201,168,76,0.10)", iconColor:GOLD,
// //   },
// // ];

// // function MissionVisionValues() {
// //   return (
// //     <section className="py-28 bg-white">
// //       <Container>
// //         <SectionHeading tag="Our Foundation" title="Mission, Vision & Values"
// //           subtitle="The principles behind every placement we deliver — no shortcuts, no compromises." />

// //         <div className="grid md:grid-cols-3 gap-6 mt-16">
// //           {mvv.map((item, i) => {
// //             const Icon = item.icon;
// //             return (
// //               <motion.div key={item.title}
// //                 initial={{ opacity:0, y:30 }}
// //                 whileInView={{ opacity:1, y:0 }}
// //                 viewport={{ once:true, margin:"-40px" }}
// //                 transition={{ delay:i*.12, duration:.6, ease:EASE }}
// //                 className="mvv-wrap glass-card rounded-2xl p-10 text-center relative overflow-hidden"
// //               >
// //                 <div className="mvv-bar"
// //                   style={{ background:`linear-gradient(90deg,${item.barFrom},${item.barTo})` }} />
// //                 <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
// //                   style={{ background:item.iconBg }}>
// //                   <span className="mvv-icon inline-flex">
// //                     <Icon size={28} style={{ color:item.iconColor }} />
// //                   </span>
// //                 </div>
// //                 <h3 className="text-xl font-black text-gray-900 mb-4">{item.title}</h3>
// //                 <p className="text-gray-500 leading-relaxed text-sm">{item.body}</p>
// //               </motion.div>
// //             );
// //           })}
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    4. STATS BAND
// // ═══════════════════════════════ */
// // const stats = [
// //   { value:20000, suffix:"+", label:"Successful Deployments" },
// //   { value:300,   suffix:"+", label:"Corporate Clients" },
// //   { value:28,    suffix:"+", label:"Countries Covered" },
// //   { value:100,   suffix:"+", label:"Mass Campaigns Executed" },
// // ];

// // function StatsBand() {
// //   const ref    = useRef(null);
// //   const inView = useInView(ref, { once:true, margin:"-80px" });

// //   return (
// //     <section ref={ref} className="py-16 relative overflow-hidden"
// //       style={{ background:`linear-gradient(135deg, ${BLUE} 0%, #0d2f6b 100%)` }}>
// //       <div className="absolute inset-0 opacity-[0.05]"
// //         style={{ backgroundImage:"radial-gradient(circle,white 1px,transparent 1px)", backgroundSize:"24px 24px" }} />
// //       <div className="absolute top-0 left-0 right-0 h-px"
// //         style={{ background:`linear-gradient(90deg,transparent,rgba(232, 228, 43, 0.7),transparent)` }} />

// //       <Container className="relative z-10">
// //         <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
// //           {stats.map((s, i) => (
// //             <motion.div key={s.label}
// //               initial={{ opacity:0, y:20 }}
// //               whileInView={{ opacity:1, y:0 }}
// //               viewport={{ once:true }}
// //               transition={{ delay:i*.1, duration:.6, ease:EASE }}
// //               className="relative text-center px-6 py-8"
// //             >
// //               {i < stats.length - 1 && (
// //                 <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 bg-white/10" />
// //               )}
// //               <CountUp value={s.value} suffix={s.suffix} inView={inView} />
// //               <p className="text-white/60 text-sm font-semibold mt-2">{s.label}</p>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    5. TIMELINE
// // ═══════════════════════════════ */
// // const milestones = [
// //   { year:"2018", title:"Company Founded in Doha",             desc:"Asliya Manpower Supply W.L.L was established in Qatar, completing our first domestic placements and earning our Ministry of Labor license (#618)." },
// //   { year:"2019", title:"First Overseas Deployments",          desc:"Launched international recruitment operations, sourcing skilled and semi-skilled workers from Asia and Africa for Qatar-based corporate clients." },
// //   { year:"2020", title:"Supreme Committee Approval",          desc:"Achieved FIFA supplier status through Supreme Committee for Delivery & Legacy approval — the highest credibility standard in Qatar's recruitment industry." },
// //   { year:"2021", title:"Mass Campaign Milestone",             desc:"Completed our 50th mass recruitment campaign, with on-site interview programs running across India, Philippines, Nepal, and Ghana." },
// //   { year:"2022", title:"4,000-Worker Single Deployment",      desc:"Executed our largest single deployment — 4,000 workers mobilized simultaneously for a major Qatar client, without compromising quality or timeline." },
// //   { year:"2025", title:"20,000+ Deployments & 28+ Countries", desc:"Reached a landmark milestone: over 20,000 successful deployments across 28+ countries and 300+ corporate clients, cementing our position as Qatar's #1 manpower partner." },
// // ];

// // function Timeline() {
// //   return (
// //     <section className="py-28" style={{ background:"#f4f8ff" }}>
// //       <Container>
// //         <SectionHeading tag="Our Journey" title="7 Years of Growth"
// //           subtitle="From a local staffing firm to Qatar's most trusted large-scale recruitment partner — here is our story." />

// //         <div className="relative mt-20 max-w-4xl mx-auto">
// //           {/* Center line */}
// //           <motion.div
// //             className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 origin-top"
// //             style={{ background:`linear-gradient(to bottom,rgba(21,72,149,0) 0%,rgba(21,72,149,0.22) 15%,rgba(21,72,149,0.22) 85%,rgba(21,72,149,0) 100%)` }}
// //             initial={{ scaleY:0 }} whileInView={{ scaleY:1 }}
// //             viewport={{ once:true }} transition={{ duration:1.2, ease:EASE }}
// //           />

// //           <div className="flex flex-col gap-12">
// //             {milestones.map((m, i) => {
// //               const isEven = i % 2 === 0;
// //               return (
// //                 <motion.div key={m.year}
// //                   initial={{ opacity:0, x: isEven ? -40 : 40 }}
// //                   whileInView={{ opacity:1, x:0 }}
// //                   viewport={{ once:true, margin:"-60px" }}
// //                   transition={{ delay:i*.1, duration:.7, ease:EASE }}
// //                   className={`relative flex items-center gap-8 flex-col lg:flex-row ${isEven ? "" : "lg:flex-row-reverse"}`}
// //                 >
// //                   {/* Card */}
// //                   <div className={`flex-1 ${isEven ? "lg:text-right" : "lg:text-left"} text-left`}>
// //                     <motion.div
// //                       whileHover={{ y:-4 }}
// //                       transition={{ type:"spring", stiffness:300, damping:22 }}
// //                       className="glass-card rounded-2xl p-6 group"
// //                     >
// //                       <h3 className="text-lg font-black text-gray-900 mb-2 group-hover:transition-colors duration-300"
// //                         style={{ "--hover-color":BLUE }}>
// //                         {m.title}
// //                       </h3>
// //                       <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
// //                     </motion.div>
// //                   </div>

// //                   {/* Year pill + dot */}
// //                   <div className="relative flex-shrink-0 flex flex-col items-center gap-2">
// //                     <motion.div
// //                       initial={{ scale:0 }} whileInView={{ scale:1 }}
// //                       viewport={{ once:true }}
// //                       transition={{ delay:i*.1+.2, type:"spring", stiffness:300, damping:18 }}
// //                       className="text-white font-black text-sm px-5 py-2.5 rounded-xl whitespace-nowrap shadow-lg"
// //                       style={{ background:BLUE, boxShadow:`0 8px 24px rgba(21,72,149,0.28)` }}
// //                     >
// //                       {m.year}
// //                     </motion.div>
// //                     <div className="hidden lg:flex tl-dot-wrap">
// //                       <div className="w-4 h-4 bg-white rounded-full shadow-md relative z-10"
// //                         style={{ border:`4px solid ${BLUE}` }} />
// //                     </div>
// //                   </div>

// //                   <div className="hidden lg:block flex-1" />
// //                 </motion.div>
// //               );
// //             })}
// //           </div>
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    6. LEADERSHIP TEAM
// // ═══════════════════════════════ */
// // const team = [
// //   { initials:"GM", name:"General Manager",      role:"Operations & Strategy",         bio:"Oversees company-wide recruitment operations, client relationships, and Qatar compliance standards." },
// //   { initials:"OR", name:"Overseas Recruitment", role:"Head of International Sourcing", bio:"Manages talent pipelines across Asia and Africa with 10+ years of cross-border deployment experience." },
// //   { initials:"CC", name:"Client Relations",     role:"Head of Corporate Accounts",     bio:"Serves 300+ corporate clients including major Qatar contractors, hospitality, and logistics groups." },
// //   { initials:"HR", name:"HR & Compliance",      role:"HR Director",                    bio:"Ensures full compliance with Qatar Labor Law, visa processing, and international recruitment standards." },
// // ];

// // function LeadershipTeam() {
// //   return (
// //     <section className="py-28 bg-white">
// //       <Container>
// //         <SectionHeading tag="Our Team" title="The People Behind Every Placement"
// //           subtitle="Dedicated specialists who manage every stage of your recruitment — from sourcing to deployment." />

// //         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
// //           {team.map((member, i) => (
// //             <motion.div key={member.name}
// //               initial={{ opacity:0, y:30 }}
// //               whileInView={{ opacity:1, y:0 }}
// //               viewport={{ once:true, margin:"-40px" }}
// //               transition={{ delay:i*.1, duration:.6, ease:EASE }}
// //               className="team-card glass-card rounded-2xl p-6 text-center"
// //             >
// //               <div className="mx-auto mb-5 inline-block">
// //                 <motion.div
// //                   whileHover={{ rotate:[0,4,-4,0] }}
// //                   transition={{ duration:.4 }}
// //                   className="avatar-ring w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg"
// //                   style={{ background:`linear-gradient(135deg,${BLUE} 0%,#0d2f6b 100%)`, boxShadow:`0 8px 24px rgba(21,72,149,0.22)` }}
// //                 >
// //                   <span className="font-black text-xl text-white">{member.initials}</span>
// //                 </motion.div>
// //               </div>

// //               <h3 className="font-bold text-gray-900 text-base mb-1">{member.name}</h3>
// //               <p className="text-sm font-semibold mb-2" style={{ color:RED }}>{member.role}</p>
// //               <p className="text-xs text-gray-400 leading-relaxed mb-5">{member.bio}</p>

// //               <motion.a href="#" aria-label={`${member.name} LinkedIn`}
// //                 whileHover={{ scale:1.15 }} whileTap={{ scale:.95 }}
// //                 className="inline-flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-300 group/li"
// //                 style={{ background:"rgba(21,72,149,0.07)" }}
// //                 onMouseEnter={e => e.currentTarget.style.background = BLUE}
// //                 onMouseLeave={e => e.currentTarget.style.background = "rgba(21,72,149,0.07)"}
// //               >
// //                 <Linkedin size={14} className="text-gray-400 group-hover/li:text-white transition-colors duration-300" />
// //               </motion.a>
// //             </motion.div>
// //           ))}
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    7. CERTIFICATIONS + PARTNERS
// // ═══════════════════════════════ */
// // const certifications = [
// //   {
// //     icon:ShieldCheck, name:"Ministry of Labor Qatar",
// //     body:"Licensed manpower recruitment agency operating under Qatar's Ministry of Labor — License #618. Full compliance with Qatar Labor Law and worker protection standards.",
// //     issued:"Active License · Since 2018",
// //     iconColor:BLUE, iconBg:"rgba(21,72,149,0.08)",
// //   },
// //   {
// //     icon:ShieldCheck, name:"Supreme Committee Approved",
// //     body:"Certified as an approved FIFA supplier by the Supreme Committee for Delivery & Legacy — the highest credibility standard for manpower providers in Qatar.",
// //     issued:"FIFA Supplier Standard · Active",
// //     iconColor:RED, iconBg:"rgba(230,34,36,0.08)",
// //   },
// //   {
// //     icon:ShieldCheck, name:"International Standards",
// //     body:"Full compliance with international labor standards and recruitment ethics. Zero exploitation guarantee. Transparent visa and documentation processing from start to finish.",
// //     issued:"Zero Exploitation · Annually Reviewed",
// //     iconColor:GOLD, iconBg:"rgba(201,168,76,0.10)",
// //   },
// // ];

// // function CertificationsPartners() {
// //   return (
// //     <section className="py-28" style={{ background:"#f4f8ff" }}>
// //       <Container>
// //         <SectionHeading tag="Credentials" title="Certified. Compliant. Trusted."
// //           subtitle="Our licenses and approvals reflect our zero-compromise approach to legal, ethical recruitment." />

// //         <div className="grid md:grid-cols-3 gap-6 mt-16">
// //           {certifications.map((cert, i) => {
// //             const Icon = cert.icon;
// //             return (
// //               <motion.div key={cert.name}
// //                 initial={{ opacity:0, y:30 }}
// //                 whileInView={{ opacity:1, y:0 }}
// //                 viewport={{ once:true, margin:"-40px" }}
// //                 transition={{ delay:i*.1, duration:.6, ease:EASE }}
// //                 className="glass-card rounded-2xl p-8"
// //               >
// //                 <motion.div
// //                   whileHover={{ rotate:[-4,4,-4,0], scale:1.12 }}
// //                   transition={{ duration:.4 }}
// //                   className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
// //                   style={{ background:cert.iconBg }}
// //                 >
// //                   <Icon size={26} style={{ color:cert.iconColor }} />
// //                 </motion.div>
// //                 <h3 className="text-lg font-black text-gray-900 mb-3">{cert.name}</h3>
// //                 <p className="text-sm text-gray-500 leading-relaxed mb-4">{cert.body}</p>
// //                 <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">{cert.issued}</span>
// //               </motion.div>
// //             );
// //           })}
// //         </div>

// //         {/* Partner logos */}
// //         <motion.div
// //           initial={{ opacity:0, y:24 }}
// //           whileInView={{ opacity:1, y:0 }}
// //           viewport={{ once:true }}
// //           transition={{ delay:.2, duration:.6 }}
// //           className="mt-16 pt-16"
// //           style={{ borderTop:"1px solid rgba(21,72,149,0.10)" }}
// //         >
// //           <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-10">
// //             Trusted by Qatar's Leading Organizations
// //           </p>
// //           <div className="flex flex-wrap justify-center gap-4">
// //             {partners.map((p, i) => {
// //               const [imgError, setImgError] = [p.__imgError, () => {}]; // placeholder, see PartnerChip below
// //               return (
// //                 <PartnerChip key={p.name} partner={p} index={i} />
// //               );
// //             })}
// //           </div>
// //         </motion.div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ── Individual partner chip (separate component so each logo
// //      can manage its own image-load-error fallback state) ── */
// // function PartnerChip({ partner: p, index: i }) {
// //   const [imgError, setImgError] = useState(false);
// //   const showLogo = p.logo && !imgError;

// //   return (
// //     <motion.div
// //       initial={{ opacity:0, scale:.9 }}
// //       whileInView={{ opacity:1, scale:1 }}
// //       viewport={{ once:true }}
// //       transition={{ delay:i*.07, duration:.5, ease:EASE }}
// //       className="partner-chip flex items-center gap-3 bg-white rounded-2xl px-5 py-3.5 cursor-default"
// //       style={{ border:"1px solid rgba(21,72,149,0.10)", boxShadow:"0 2px 12px rgba(21,72,149,0.06)" }}
// //     >
// //       <div
// //         className="w-28 h-16 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
// //         style={{
// //           background: showLogo ? "transparent" : `linear-gradient(135deg,${BLUE} 0%,#0d2f6b 100%)`,
// //         }}
// //       >
// //         {showLogo ? (
// //           <img
// //             src={p.logo}
// //             alt={p.name}
// //             className="w-full h-full object-contain p-1.5"
// //             onError={() => setImgError(true)}
// //           />
// //         ) : (
// //           <span className="text-xs font-black" style={{ color:GOLD }}>{p.abbr}</span>
// //         )}
// //       </div>
// //       <span className="font-semibold text-gray-600 text-sm">{p.name}</span>
// //     </motion.div>
// //   );
// // }

// // /* ═══════════════════════════════
// //    8. CTA BANNER
// // ═══════════════════════════════ */
// // function CTABanner() {
// //   return (
// //     <section className="py-20 bg-white">
// //       <Container>
// //         <motion.div
// //           initial={{ opacity:0, y:30 }}
// //           whileInView={{ opacity:1, y:0 }}
// //           viewport={{ once:true }}
// //           transition={{ duration:.8, ease:EASE }}
// //           className="relative rounded-3xl overflow-hidden px-8 py-16 md:p-20 text-center"
// //           style={{ background:`linear-gradient(135deg, ${BLUE} 0%, #0d2f6b 55%, #091d46 100%)` }}
// //         >
// //           {/* Gold top line */}
// //           <div className="absolute top-0 left-0 right-0 h-px"
// //             style={{ background:`linear-gradient(90deg,transparent,rgba(190, 40, 40, 0.8),transparent)` }} />

// //           {/* Bg orbs */}
// //           <div className="absolute inset-0 overflow-hidden pointer-events-none">
// //             <div className="orb1 absolute -top-20 -left-20 w-80 h-80 rounded-full blur-3xl"
// //               style={{ background:"#6b9fff", opacity:.08 }} />
// //             <div className="orb2 absolute -bottom-20 -right-20 w-96 h-96 rounded-full blur-3xl"
// //               style={{ background:RED, opacity:.09 }} />
// //             <div className="absolute inset-0 opacity-[.04]"
// //               style={{ backgroundImage:"radial-gradient(circle,white 1px,transparent 1px)", backgroundSize:"32px 32px" }} />
// //             <div className="ring-spin-cw  absolute top-6 right-12 w-40 h-40 border border-dashed border-white/[.07] rounded-full" />
// //             <div className="ring-spin-ccw absolute bottom-6 left-12 w-24 h-24 border border-dashed border-white/[.07] rounded-full" />
// //           </div>

// //           <div className="relative z-10 max-w-2xl mx-auto">
// //             <motion.div
// //               initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
// //               viewport={{ once:true }} transition={{ delay:.2, duration:.6 }}
// //               className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-8"
// //               style={{ background:"rgba(255,255,255,0.10)", border:"1px solid rgba(255,255,255,0.20)" }}
// //             >
// //               <span className="w-2 h-2 rounded-full animate-pulse" style={{ background:RED }} />
// //               <span className="text-white/90 text-sm font-semibold">Stop Recruiting Slowly. Start Hiring Smart.</span>
// //             </motion.div>

// //             <motion.h2
// //               initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
// //               viewport={{ once:true }} transition={{ delay:.3, duration:.7 }}
// //               className="shimmer-text text-4xl md:text-5xl font-black leading-tight mb-6"
// //             >
// //               Ready to Grow Your Workforce?
// //             </motion.h2>

// //             <motion.p
// //               initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
// //               viewport={{ once:true }} transition={{ delay:.4, duration:.6 }}
// //               className="text-white/70 text-lg leading-relaxed mb-10"
// //             >
// //               Every week you delay hiring costs money. Asliya delivers in 25–30 days. We've done this 20,000+ times. Your competitors are already with us.
// //             </motion.p>

// //             <motion.div
// //               initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }}
// //               viewport={{ once:true }} transition={{ delay:.5, duration:.6 }}
// //               className="flex flex-wrap gap-4 justify-center"
// //             >
// //               <motion.a href="tel:+97444434386"
// //                 whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:.97 }}
// //                 className="font-bold px-8 py-4 rounded-2xl flex items-center gap-2.5 text-white transition-shadow duration-300"
// //                 style={{ background:RED, boxShadow:`0 12px 32px rgba(0,0,0,0.22)` }}
// //               >
// //                 <Phone size={18} /> Call Now: +974 4443 4386
// //               </motion.a>
// //               <motion.a href="mailto:business@asliyarecruitment.com"
// //                 whileHover={{ scale:1.04, y:-2 }} whileTap={{ scale:.97 }}
// //                 className="font-bold px-8 py-4 rounded-2xl flex items-center gap-2.5 text-white transition-all duration-300"
// //                 style={{ background:"rgba(255,255,255,0.10)", border:"1px solid rgba(255,255,255,0.20)" }}
// //                 onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.20)"}
// //                 onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.10)"}
// //               >
// //                 <Mail size={18} /> Email Us
// //               </motion.a>
// //             </motion.div>

// //             <motion.p
// //               initial={{ opacity:0 }} whileInView={{ opacity:1 }}
// //               viewport={{ once:true }} transition={{ delay:.7, duration:.6 }}
// //               className="mt-8 text-white/40 text-sm"
// //             >
// //               Free consultation · Response within 24 hours · business@asliyarecruitment.com
// //             </motion.p>
// //           </div>
// //         </motion.div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    PAGE
// // ═══════════════════════════════ */
// // export default function About() {
// //   return (
// //     <div className="min-h-screen font-sans antialiased" style={{ background:"#f4f8ff" }}>
// //       <Navbar />
// //       <main>
// //         <PageHero />
// //         <WhoWeAre />
// //         <MissionVisionValues />
// //         <StatsBand />
// //         <Timeline />
// //         <LeadershipTeam />
// //         <CertificationsPartners />
// //         <CTABanner />
// //       </main>
// //       <Footer />
// //     </div>
// //   );
// // }

// // import { useEffect, useRef, useState } from "react";
// // import {
// //   motion, MotionConfig, useInView, useScroll, useSpring, animate,
// // } from "framer-motion";
// // import { ChevronRight, Download, Phone, Mail, Shield, Award, CheckCircle, Users } from "lucide-react";
// // import Navbar from "../components/layout/Navbar";
// // import Footer from "../components/layout/Footer";
// // import Container from "../components/ui/Container";
// // import { clientsData as partners } from "../mockData";

// // /* ─── Brand palette (from the Star House logo — same as Navbar / Footer / Hero) ─── */
// // const C = {
// //   navy: "#0d2a56",
// //   navyDark: "#081a38",
// //   royal: "#1d4fa0",
// //   gold: "#d1a125",
// //   goldLight: "#eccd76",
// //   mist: "#f3f6fb",
// // };

// // /* TODO: replace with Star House's real contact details */
// // const CONTACT = {
// //   phoneLabel: "+965 0000 0000",
// //   phoneHref: "tel:+9650000000",
// //   email: "info@yourdomain.com",
// // };

// // /* ─── Motion vocabulary: one easing, two variants, reused everywhere ─── */
// // const EASE = [0.22, 1, 0.36, 1];
// // const VIEW = { once: true, margin: "-60px" };
// // const fadeUp = {
// //   hidden: { opacity: 0, y: 20 },
// //   visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
// // };
// // const stagger = (gap = 0.1, delay = 0) => ({
// //   hidden: {},
// //   visible: { transition: { staggerChildren: gap, delayChildren: delay } },
// // });

// // /* ─── Animated outline star from the logo (draws in, then turns very slowly) ─── */
// // const starPoints = (cx, cy, R, r) =>
// //   Array.from({ length: 10 }, (_, i) => {
// //     const a = -Math.PI / 2 + (i * Math.PI) / 5;
// //     const rad = i % 2 ? r : R;
// //     return `${cx + rad * Math.cos(a)},${cy + rad * Math.sin(a)}`;
// //   }).join(" ");

// // function StarOutline({ className }) {
// //   return (
// //     <div className={className} aria-hidden="true">
// //       <motion.svg
// //         viewBox="0 0 200 200"
// //         fill="none"
// //         className="h-auto w-full"
// //         animate={{ rotate: 360 }}
// //         transition={{ duration: 160, ease: "linear", repeat: Infinity }}
// //       >
// //         {[[95, 38], [72, 29], [49, 20]].map(([R, r], i) => (
// //           <motion.polygon
// //             key={R}
// //             points={starPoints(100, 100, R, r)}
// //             stroke={C.gold}
// //             strokeWidth="0.5"
// //             strokeLinejoin="round"
// //             initial={{ pathLength: 0, opacity: 0 }}
// //             whileInView={{ pathLength: 1, opacity: 1 }}
// //             viewport={{ once: true }}
// //             transition={{ duration: 2.2, delay: 0.3 + i * 0.35, ease: EASE }}
// //           />
// //         ))}
// //       </motion.svg>
// //     </div>
// //   );
// // }

// // /* ─── Thin gold reading-progress bar ─── */
// // function ScrollProgress() {
// //   const { scrollYProgress } = useScroll();
// //   const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
// //   return (
// //     <motion.div
// //       className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
// //       style={{ scaleX, background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight})` }}
// //       aria-hidden="true"
// //     />
// //   );
// // }

// // function CountUp({ value, suffix = "", inView }) {
// //   const [n, setN] = useState(0);
// //   useEffect(() => {
// //     if (!inView) return;
// //     const c = animate(0, value, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
// //     return c.stop;
// //   }, [inView, value]);
// //   return <>{n.toLocaleString()}{suffix}</>;
// // }

// // function SectionTitle({ title, children, light = false, className = "" }) {
// //   return (
// //     <motion.div className={className} variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
// //       <motion.h2
// //         variants={fadeUp}
// //         className="font-display font-semibold tracking-[-0.015em] leading-[1.1] text-[30px] sm:text-[40px]"
// //         style={{ color: light ? "#fff" : C.navy }}
// //       >
// //         {title}
// //       </motion.h2>
// //       {children && (
// //         <motion.p
// //           variants={fadeUp}
// //           className={`mt-4 text-[16px] leading-[1.7] max-w-[52ch] ${light ? "text-slate-300" : "text-slate-600"}`}
// //         >
// //           {children}
// //         </motion.p>
// //       )}
// //     </motion.div>
// //   );
// // }

// // const btnBase =
// //   "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-7 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

// // const Sheen = () => (
// //   <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
// // );

// // /* ═══════════════════════════════
// //    1. HERO
// // ═══════════════════════════════ */
// // const trust = [
// //   { icon: Shield, label: "Licensed Manpower Recruitment Agency" },
// //   { icon: Award, label: "ISO 9001 Certified" },
// //   { icon: CheckCircle, label: "Kuwait Labor Law Compliant" },
// // ];

// // const lineReveal = {
// //   hidden: { y: "105%" },
// //   visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
// // };

// // function PageHero() {
// //   return (
// //     <section className="relative overflow-hidden pt-28 pb-20 sm:pb-24" style={{ background: C.navyDark }}>
// //       <StarOutline className="pointer-events-none absolute -right-[14%] top-1/2 w-[680px] -translate-y-1/2 opacity-[0.12]" />
// //       <Container className="relative z-10">
// //         <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
// //           <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-[13.5px] text-slate-400">
// //             <a href="/" className="transition-colors hover:text-white">Home</a>
// //             <ChevronRight size={14} />
// //             <span className="text-white">About us</span>
// //           </motion.nav>

// //           <h1 className="font-display text-white font-semibold tracking-[-0.02em] leading-[1.05] text-[40px] sm:text-[58px] xl:text-[68px]">
// //             {["About Star House", "Recruitment Company"].map((t) => (
// //               <span key={t} className="block overflow-hidden pb-[0.1em]">
// //                 <motion.span className="block" variants={lineReveal}>{t}</motion.span>
// //               </span>
// //             ))}
// //           </h1>

// //           <motion.p variants={fadeUp} className="mt-6 max-w-[54ch] text-[17px] leading-[1.7] text-slate-300">
// //             We deliver pre-screened talent from 28+ countries to Kuwait's leading companies, fast,
// //             compliant and at scale.
// //           </motion.p>

// //           <motion.ul variants={stagger(0.08)} className="mt-10 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-8">
// //             {trust.map(({ icon: Icon, label }) => (
// //               <motion.li key={label} variants={fadeUp} className="flex items-center gap-2 text-[14px] text-slate-300">
// //                 <Icon size={15} style={{ color: C.gold }} className="flex-shrink-0" />
// //                 {label}
// //               </motion.li>
// //             ))}
// //           </motion.ul>
// //         </motion.div>
// //       </Container>

// //       {/* Gold hairline that draws across the bottom edge */}
// //       <motion.div
// //         className="absolute inset-x-0 bottom-0 h-px origin-left"
// //         style={{ background: `linear-gradient(90deg, ${C.gold}, rgba(209,161,37,0))` }}
// //         initial={{ scaleX: 0 }}
// //         animate={{ scaleX: 1 }}
// //         transition={{ delay: 1, duration: 1.4, ease: EASE }}
// //       />
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    2. WHO WE ARE
// // ═══════════════════════════════ */
// // const facts = [
// //   ["Headquarters", "Hawalli, Kuwait"],
// //   ["Recruits from", "28+ countries across Asia, Africa, Europe and the Middle East"],
// //   ["Typical deployment", "25–30 days from confirmed order"],
// //   ["Largest single order", "4,000 workers mobilized"],
// //   ["Sectors", "Construction, hospitality, healthcare, security, logistics, retail and domestic services"],
// //   ["Standards", "ISO 9001 certified and Kuwait Labor Law compliant"],
// // ];

// // function WhoWeAre() {
// //   return (
// //     <section className="bg-white py-24 sm:py-28">
// //       <Container>
// //         <div className="grid gap-14 lg:grid-cols-2 lg:gap-24">
// //           <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
// //             <motion.h2
// //               variants={fadeUp}
// //               className="font-display font-semibold tracking-[-0.015em] leading-[1.1] text-[30px] sm:text-[40px]"
// //               style={{ color: C.navy }}
// //             >
// //               Fast, reliable recruitment without the compliance risk.
// //             </motion.h2>
// //             <motion.p variants={fadeUp} className="mt-6 max-w-[58ch] text-[16px] leading-[1.75] text-slate-600">
// //               Star House Recruitment Company is a Kuwait-based agency trusted by the country's
// //               organizations to source, screen and deploy skilled and semi-skilled workers from
// //               28+ countries.
// //             </motion.p>
// //             <motion.p variants={fadeUp} className="mt-4 max-w-[58ch] text-[16px] leading-[1.75] text-slate-600">
// //               As a licensed, ISO 9001 certified agency, we have completed 20,000+ deployments for
// //               300+ corporate clients, including single orders of up to 4,000 workers, all within
// //               our 25–30 day timeline.
// //             </motion.p>
// //             <motion.div variants={fadeUp}>
// //               <a
// //                 href="/company-profile.pdf"
// //                 download
// //                 className={`${btnBase} mt-9 text-white focus-visible:outline-[#1d4fa0]`}
// //                 style={{ background: C.navy }}
// //               >
// //                 <Sheen />
// //                 <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
// //                 <span className="relative">Download company profile</span>
// //               </a>
// //             </motion.div>
// //           </motion.div>

// //           <motion.dl variants={stagger(0.09, 0.1)} initial="hidden" whileInView="visible" viewport={VIEW}>
// //             {facts.map(([k, v]) => (
// //               <motion.div
// //                 key={k}
// //                 variants={fadeUp}
// //                 className="grid gap-1 border-t border-slate-200 py-4 transition-colors duration-300 hover:border-t-[#d1a125] sm:grid-cols-[170px_1fr] sm:gap-6 last:border-b"
// //               >
// //                 <dt className="text-[14px] text-slate-500">{k}</dt>
// //                 <dd className="text-[15.5px] font-medium leading-relaxed" style={{ color: C.navy }}>{v}</dd>
// //               </motion.div>
// //             ))}
// //           </motion.dl>
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    3. MISSION, VISION, VALUES
// // ═══════════════════════════════ */
// // const mvv = [
// //   { title: "Our mission", body: "To deliver fast, reliable and compliant recruitment for businesses across Kuwait, connecting the right people to the right roles within 25–30 days, every time." },
// //   { title: "Our vision", body: "To be Kuwait's most trusted manpower partner, recognized for speed, scale and ethical recruitment that benefits employers, workers and communities in 28+ countries." },
// //   { title: "Our values", body: "Zero exploitation and full transparency. Strict compliance with Kuwait Labor Law and international standards. The same quality whether we place 10 workers or 4,000." },
// // ];

// // function MissionVisionValues() {
// //   return (
// //     <section className="py-24 sm:py-28" style={{ background: C.mist }}>
// //       <Container>
// //         <SectionTitle title="What we stand for">
// //           The principles behind every placement, with no shortcuts and no compromises.
// //         </SectionTitle>
// //         <motion.div
// //           variants={stagger(0.15)}
// //           initial="hidden"
// //           whileInView="visible"
// //           viewport={VIEW}
// //           className="mt-14 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-slate-300/70"
// //         >
// //           {mvv.map((m) => (
// //             <motion.div key={m.title} variants={fadeUp} className="group md:px-8 md:first:pl-0 md:last:pr-0">
// //               <h3 className="font-display text-[24px] font-semibold" style={{ color: C.navy }}>{m.title}</h3>
// //               <motion.div
// //                 variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.25, ease: EASE } } }}
// //                 className="mt-3 h-[2px] w-10 origin-left"
// //                 style={{ background: C.gold }}
// //               />
// //               <p className="mt-4 text-[15.5px] leading-[1.75] text-slate-600">{m.body}</p>
// //             </motion.div>
// //           ))}
// //         </motion.div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    4. STATS
// // ═══════════════════════════════ */
// // const stats = [
// //   { value: 20000, suffix: "+", label: "Successful deployments" },
// //   { value: 300, suffix: "+", label: "Corporate clients" },
// //   { value: 28, suffix: "+", label: "Countries covered" },
// //   { value: 100, suffix: "+", label: "Mass campaigns executed" },
// // ];

// // function StatsBand() {
// //   const ref = useRef(null);
// //   const inView = useInView(ref, { once: true, margin: "-80px" });
// //   return (
// //     <section ref={ref} className="relative py-16 sm:py-20" style={{ background: C.navy }}>
// //       <motion.div
// //         className="absolute inset-x-0 top-0 h-px origin-center"
// //         style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }}
// //         initial={{ scaleX: 0 }}
// //         animate={inView ? { scaleX: 1 } : {}}
// //         transition={{ duration: 1.4, ease: EASE }}
// //       />
// //       <Container>
// //         <motion.dl
// //           variants={stagger(0.12)}
// //           initial="hidden"
// //           animate={inView ? "visible" : "hidden"}
// //           className="grid grid-cols-2 gap-y-10 lg:grid-cols-4 lg:divide-x lg:divide-white/15"
// //         >
// //           {stats.map((s) => (
// //             <motion.div key={s.label} variants={fadeUp} className="flex flex-col lg:px-8 lg:first:pl-0">
// //               <dt className="order-2 mt-2 text-[14px] text-slate-300">{s.label}</dt>
// //               <dd className="font-display text-[40px] sm:text-[52px] font-semibold leading-none tabular-nums text-white">
// //                 <CountUp value={s.value} suffix={s.suffix} inView={inView} />
// //               </dd>
// //             </motion.div>
// //           ))}
// //         </motion.dl>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    5. HOW A DEPLOYMENT WORKS (scroll-linked progress rail)
// // ═══════════════════════════════ */
// // /* TODO: edit these stages to match Star House's real process */
// // const process = [
// //   { range: "Day 1", title: "Order confirmed", note: "Job orders, headcount and terms agreed with your team." },
// //   { range: "Days 2–10", title: "Sourcing and screening", note: "Candidates shortlisted from our pool across 28+ countries." },
// //   { range: "Days 11–20", title: "Documents and approvals", note: "Contracts, visas and compliance paperwork processed." },
// //   { range: "Days 21–26", title: "Medical and travel", note: "Fitness checks completed and flights arranged." },
// //   { range: "Days 27–30", title: "Arrival and handover", note: "Workers arrive in Kuwait and report to your site." },
// // ];

// // function HowWeWork() {
// //   const ref = useRef(null);
// //   const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
// //   const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

// //   return (
// //     <section className="bg-white py-24 sm:py-28">
// //       <Container>
// //         <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
// //           <SectionTitle title="How a deployment works" className="lg:sticky lg:top-28 lg:self-start">
// //             Every order follows the same five stages, so you always know where your workers are
// //             and when they arrive.
// //           </SectionTitle>

// //           <ol ref={ref} className="relative pl-9">
// //             <span className="absolute bottom-0 left-[5px] top-0 w-px bg-slate-200" aria-hidden="true" />
// //             <motion.span
// //               className="absolute bottom-0 left-[5px] top-0 w-px origin-top"
// //               style={{ scaleY, background: C.gold }}
// //               aria-hidden="true"
// //             />
// //             {process.map((p) => (
// //               <li key={p.title} className="relative grid gap-1 border-t border-slate-200 py-6 sm:grid-cols-[140px_1fr] sm:gap-6 last:border-b">
// //                 <motion.span
// //                   className="absolute -left-9 top-[33px] h-[11px] w-[11px] rounded-full border-2"
// //                   initial={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1" }}
// //                   whileInView={{ backgroundColor: C.gold, borderColor: C.gold, scale: [1, 1.5, 1] }}
// //                   viewport={{ once: true, margin: "-40% 0px -50% 0px" }}
// //                   transition={{ duration: 0.5 }}
// //                   aria-hidden="true"
// //                 />
// //                 <motion.p
// //                   variants={fadeUp}
// //                   initial="hidden"
// //                   whileInView="visible"
// //                   viewport={VIEW}
// //                   className="font-display text-[22px] font-semibold"
// //                   style={{ color: C.royal }}
// //                 >
// //                   {p.range}
// //                 </motion.p>
// //                 <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW}>
// //                   <h3 className="text-[17px] font-semibold" style={{ color: C.navy }}>{p.title}</h3>
// //                   <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{p.note}</p>
// //                 </motion.div>
// //               </li>
// //             ))}
// //           </ol>
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    6. TEAM
// // ═══════════════════════════════ */
// // /* TODO: add real names and photos when available */
// // const team = [
// //   { role: "General Manager", area: "Operations and strategy", bio: "Oversees company-wide recruitment operations, client relationships and compliance standards in Kuwait." },
// //   { role: "Overseas Recruitment", area: "International sourcing", bio: "Manages talent pipelines across Asia and Africa and coordinates cross-border deployments." },
// //   { role: "Client Relations", area: "Corporate accounts", bio: "Works with 300+ corporate clients across construction, hospitality, logistics and more." },
// //   { role: "HR and Compliance", area: "Legal and documentation", bio: "Ensures full compliance with Kuwait Labor Law, visa processing and recruitment standards." },
// // ];

// // function LeadershipTeam() {
// //   return (
// //     <section className="py-24 sm:py-28" style={{ background: C.mist }}>
// //       <Container>
// //         <SectionTitle title="The team behind every placement">
// //           Specialists who manage each stage of your recruitment, from sourcing to deployment.
// //         </SectionTitle>
// //         <motion.div
// //           variants={stagger(0.1)}
// //           initial="hidden"
// //           whileInView="visible"
// //           viewport={VIEW}
// //           className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
// //         >
// //           {team.map((m) => (
// //             <motion.div
// //               key={m.role}
// //               variants={fadeUp}
// //               className="group border-t-2 border-[#0d2a56] pt-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d1a125]"
// //             >
// //               <h3 className="font-display text-[21px] font-semibold transition-colors duration-300 group-hover:text-[#1d4fa0]" style={{ color: C.navy }}>
// //                 {m.role}
// //               </h3>
// //               <p className="mt-1 text-[14px] font-medium" style={{ color: C.royal }}>{m.area}</p>
// //               <p className="mt-3 text-[14.5px] leading-[1.7] text-slate-600">{m.bio}</p>
// //             </motion.div>
// //           ))}
// //         </motion.div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    7. CREDENTIALS + CLIENTS
// // ═══════════════════════════════ */
// // const credentials = [
// //   { icon: Shield, title: "Licensed recruitment agency", body: "Operating as a licensed manpower recruitment agency in Kuwait, with worker protection built into every contract." },
// //   { icon: Award, title: "ISO 9001 certified", body: "A documented, audited quality system covering how we source, screen and deploy." },
// //   { icon: CheckCircle, title: "Kuwait Labor Law compliant", body: "Transparent visa and documentation processing from the first interview to arrival." },
// //   { icon: Users, title: "Ethical recruitment", body: "Zero exploitation and full transparency in how every worker is recruited, documented and deployed." },
// // ];

// // function PartnerCell({ partner: p }) {
// //   const [failed, setFailed] = useState(false);
// //   return (
// //     <motion.div
// //       variants={fadeUp}
// //       className="group flex h-24 items-center justify-center bg-white p-4 transition-colors duration-300 hover:bg-[#f3f6fb]"
// //     >
// //       {p.logo && !failed ? (
// //         <img
// //           src={p.logo}
// //           alt={p.name}
// //           className="max-h-full max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
// //           onError={() => setFailed(true)}
// //         />
// //       ) : (
// //         <span className="text-center text-[13.5px] font-semibold text-slate-500 transition-colors duration-300 group-hover:text-[#0d2a56]">
// //           {p.name}
// //         </span>
// //       )}
// //     </motion.div>
// //   );
// // }

// // function Credentials() {
// //   return (
// //     <section className="bg-white py-24 sm:py-28">
// //       <Container>
// //         <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
// //           <SectionTitle title="Certified, compliant and accountable" className="lg:sticky lg:top-28 lg:self-start">
// //             Our licenses and standards reflect a zero-compromise approach to legal, ethical recruitment.
// //           </SectionTitle>
// //           <motion.ul variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={VIEW}>
// //             {credentials.map(({ icon: Icon, title, body }) => (
// //               <motion.li
// //                 key={title}
// //                 variants={fadeUp}
// //                 className="group flex gap-5 border-t border-slate-200 py-6 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b"
// //               >
// //                 <span
// //                   className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md text-[#eccd76] transition-colors duration-300 group-hover:bg-[#d1a125] group-hover:text-[#081a38]"
// //                   style={{ background: C.navy }}
// //                 >
// //                   <Icon size={18} color="currentColor" />
// //                 </span>
// //                 <div>
// //                   <h3 className="text-[17px] font-semibold" style={{ color: C.navy }}>{title}</h3>
// //                   <p className="mt-1 max-w-[58ch] text-[15px] leading-relaxed text-slate-600">{body}</p>
// //                 </div>
// //               </motion.li>
// //             ))}
// //           </motion.ul>
// //         </div>

// //         {/* Client logo wall */}
// //         <div className="mt-20">
// //           <SectionTitle title="Trusted by leading organizations" className="[&_h2]:text-[24px] sm:[&_h2]:text-[28px]" />
// //           <motion.div
// //             variants={stagger(0.05)}
// //             initial="hidden"
// //             whileInView="visible"
// //             viewport={VIEW}
// //             className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-4"
// //           >
// //             {partners.map((p) => (
// //               <PartnerCell key={p.name} partner={p} />
// //             ))}
// //           </motion.div>
// //         </div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    8. CTA
// // ═══════════════════════════════ */
// // function CTABanner() {
// //   return (
// //     <section className="relative overflow-hidden py-20 sm:py-24" style={{ background: C.navyDark }}>
// //       <StarOutline className="pointer-events-none absolute -left-[12%] top-1/2 w-[560px] -translate-y-1/2 opacity-[0.12]" />
// //       <Container className="relative z-10">
// //         <motion.div
// //           variants={stagger(0.12)}
// //           initial="hidden"
// //           whileInView="visible"
// //           viewport={VIEW}
// //           className="max-w-[640px]"
// //         >
// //           <motion.h2
// //             variants={fadeUp}
// //             className="font-display text-[34px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.015em] text-white"
// //           >
// //             Ready to grow your workforce?
// //           </motion.h2>
// //           <motion.p variants={fadeUp} className="mt-5 text-[17px] leading-[1.7] text-slate-300">
// //             Tell us how many people you need and by when. We reply within 24 hours with a
// //             mobilization plan.
// //           </motion.p>
// //           <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
// //             <a
// //               href={CONTACT.phoneHref}
// //               className={`${btnBase} focus-visible:outline-[#eccd76]`}
// //               style={{ background: C.gold, color: C.navyDark }}
// //             >
// //               <Sheen />
// //               <Phone size={16} className="relative" />
// //               <span className="relative">Call {CONTACT.phoneLabel}</span>
// //             </a>
// //             <a
// //               href={`mailto:${CONTACT.email}`}
// //               className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}
// //             >
// //               <Mail size={16} />
// //               Email us
// //             </a>
// //           </motion.div>
// //         </motion.div>
// //       </Container>
// //     </section>
// //   );
// // }

// // /* ═══════════════════════════════
// //    PAGE
// // ═══════════════════════════════ */
// // export default function About() {
// //   return (
// //     <MotionConfig reducedMotion="user">
// //       <div className="min-h-screen bg-white font-body antialiased selection:bg-[#d1a125]/30">
// //         <ScrollProgress />
// //         <Navbar />
// //         <main>
// //           <PageHero />
// //           <WhoWeAre />
// //           <MissionVisionValues />
// //           <StatsBand />
// //           <HowWeWork />
// //           <LeadershipTeam />
// //           <Credentials />
// //           <CTABanner />
// //         </main>
// //         <Footer />
// //         <style>{`
// //           @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
// //           .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
// //           .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
// //           html { scroll-behavior: smooth; }
// //         `}</style>
// //       </div>
// //     </MotionConfig>
// //   );
// // }

// import { useEffect, useRef, useState } from "react";
// import {
//   motion, MotionConfig, useInView, useScroll, useSpring, animate,
// } from "framer-motion";
// import { ChevronRight, Download, Phone, Mail, Shield, Award, CheckCircle, Users } from "lucide-react";
// import Navbar from "../components/layout/Navbar";
// import Footer from "../components/layout/Footer";
// import Container from "../components/ui/Container";
// import { clientsData as partners } from "../mockData";
// import directorImg from "../../assets/person.jpg";

// /* ─── Brand palette (from the Star House logo — same as Navbar / Footer / Hero) ─── */
// const C = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#d1a125",
//   goldLight: "#eccd76",
//   mist: "#f3f6fb",
// };

// /* TODO: replace with Star House's real contact details */
// const CONTACT = {
//   phoneLabel: "+965 0000 0000",
//   phoneHref: "tel:+9650000000",
//   email: "info@yourdomain.com",
// };

// /* ─── Shared spacing / type tokens (edit here to tune the whole page) ─── */
// const SECTION_Y = "py-12 sm:py-16 lg:py-16 xl:py-20";
// const H2 = "font-display font-semibold tracking-[-0.015em] leading-[1.12] text-[28px] sm:text-[36px] lg:text-[40px] xl:text-[46px]";
// const BODY = "text-[15px] sm:text-[16px] xl:text-[17px] leading-[1.75]";

// /* ─── Motion vocabulary: one easing, two variants, reused everywhere ─── */
// const EASE = [0.22, 1, 0.36, 1];
// const VIEW = { once: true, margin: "-60px" };
// const fadeUp = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
// };
// const stagger = (gap = 0.1, delay = 0) => ({
//   hidden: {},
//   visible: { transition: { staggerChildren: gap, delayChildren: delay } },
// });

// /* ─── Animated outline star from the logo (draws in, then turns very slowly) ─── */
// const starPoints = (cx, cy, R, r) =>
//   Array.from({ length: 10 }, (_, i) => {
//     const a = -Math.PI / 2 + (i * Math.PI) / 5;
//     const rad = i % 2 ? r : R;
//     return `${cx + rad * Math.cos(a)},${cy + rad * Math.sin(a)}`;
//   }).join(" ");

// function StarOutline({ className }) {
//   return (
//     <div className={className} aria-hidden="true">
//       <motion.svg
//         viewBox="0 0 200 200"
//         fill="none"
//         className="h-auto w-full"
//         animate={{ rotate: 360 }}
//         transition={{ duration: 160, ease: "linear", repeat: Infinity }}
//       >
//         {[[95, 38], [72, 29], [49, 20]].map(([R, r], i) => (
//           <motion.polygon
//             key={R}
//             points={starPoints(100, 100, R, r)}
//             stroke={C.gold}
//             strokeWidth="0.5"
//             strokeLinejoin="round"
//             initial={{ pathLength: 0, opacity: 0 }}
//             whileInView={{ pathLength: 1, opacity: 1 }}
//             viewport={{ once: true }}
//             transition={{ duration: 2.2, delay: 0.3 + i * 0.35, ease: EASE }}
//           />
//         ))}
//       </motion.svg>
//     </div>
//   );
// }

// /* ─── Thin gold reading-progress bar ─── */
// function ScrollProgress() {
//   const { scrollYProgress } = useScroll();
//   const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
//   return (
//     <motion.div
//       className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
//       style={{ scaleX, background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight})` }}
//       aria-hidden="true"
//     />
//   );
// }

// function CountUp({ value, suffix = "", inView }) {
//   const [n, setN] = useState(0);
//   useEffect(() => {
//     if (!inView) return;
//     const c = animate(0, value, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
//     return c.stop;
//   }, [inView, value]);
//   return <>{n.toLocaleString()}{suffix}</>;
// }

// function SectionTitle({ title, children, light = false, className = "" }) {
//   return (
//     <motion.div className={className} variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
//       <motion.h2 variants={fadeUp} className={H2} style={{ color: light ? "#fff" : C.navy }}>
//         {title}
//       </motion.h2>
//       {children && (
//         <motion.p
//           variants={fadeUp}
//           className={`mt-4 xl:mt-5 text-[15px] sm:text-[16px] xl:text-[17px] leading-[1.7] max-w-[52ch] xl:max-w-[56ch] ${light ? "text-slate-300" : "text-slate-600"}`}
//         >
//           {children}
//         </motion.p>
//       )}
//     </motion.div>
//   );
// }

// const btnBase =
//   "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-3 lg:px-7 lg:py-3.5 xl:px-8 xl:py-4 text-[14px] lg:text-[15px] xl:text-[16px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

// const Sheen = () => (
//   <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
// );

// /* ═══════════════════════════════
//    1. HERO
// ═══════════════════════════════ */
// const trust = [
//   { icon: Shield, label: "Licensed Manpower Recruitment Agency" },
//   { icon: Award, label: "ISO 9001 Certified" },
//   { icon: CheckCircle, label: "Kuwait Labor Law Compliant" },
// ];

// const lineReveal = {
//   hidden: { y: "105%" },
//   visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
// };


// function PageHero() {
//   return (
//     <section
//       className="relative overflow-hidden pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16 xl:pt-16 xl:pb-20"
//       style={{ background: C.navyDark }}
//     >
//       <StarOutline className="pointer-events-none absolute -right-[14%] top-1/2 w-[480px] lg:w-[600px] xl:w-[680px] -translate-y-1/2 opacity-[0.12]" />
//       <Container className="relative z-10">
//         <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
//           <motion.nav
//             variants={fadeUp}
//             aria-label="Breadcrumb"
//             className="mb-5 lg:mb-6 flex items-center gap-2 text-[13px] xl:text-[14px] text-slate-400"
//           >
//             <a href="/" className="transition-colors hover:text-white">Home</a>
//             <ChevronRight size={14} />
//             <span className="text-white">About us</span>
//           </motion.nav>
//           <img src={directorImg} alt="" />

//           <h1 className="font-display text-white font-semibold tracking-[-0.02em] leading-[1.06] text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[60px]">
//             {["About Star House", "Recruitment Company"].map((t) => (
//               <span key={t} className="block overflow-hidden pb-[0.1em]">
//                 <motion.span className="block" variants={lineReveal}>{t}</motion.span>
//               </span>
//             ))}
//           </h1>

//           <motion.p
//             variants={fadeUp}
//             className="mt-4 lg:mt-5 max-w-[54ch] text-[16px] lg:text-[17px] xl:text-[18px] leading-[1.7] text-slate-300"
//           >
//             We deliver pre-screened talent from 28+ countries to Kuwait's leading companies, fast,
//             compliant and at scale.
//           </motion.p>

//           <motion.ul
//             variants={stagger(0.08)}
//             className="mt-7 lg:mt-8 xl:mt-9 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-8 xl:gap-x-10"
//           >
//             {trust.map(({ icon: Icon, label }) => (
//               <motion.li
//                 key={label}
//                 variants={fadeUp}
//                 className="flex items-center gap-2 text-[13.5px] lg:text-[14px] xl:text-[15px] text-slate-300"
//               >
//                 <Icon size={16} style={{ color: C.gold }} className="flex-shrink-0" />
//                 {label}
//               </motion.li>
//             ))}
//           </motion.ul>
//         </motion.div>
//       </Container>

//       {/* Gold hairline that draws across the bottom edge */}
//       <motion.div
//         className="absolute inset-x-0 bottom-0 h-px origin-left"
//         style={{ background: `linear-gradient(90deg, ${C.gold}, rgba(209,161,37,0))` }}
//         initial={{ scaleX: 0 }}
//         animate={{ scaleX: 1 }}
//         transition={{ delay: 1, duration: 1.4, ease: EASE }}
//       />
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    2. WHO WE ARE
// ═══════════════════════════════ */
// const facts = [
//   ["Headquarters", "Hawalli, Kuwait"],
//   ["Recruits from", "28+ countries across Asia, Africa, Europe and the Middle East"],
//   ["Typical deployment", "25–30 days from confirmed order"],
//   ["Largest single order", "4,000 workers mobilized"],
//   ["Sectors", "Construction, hospitality, healthcare, security, logistics, retail and domestic services"],
//   ["Standards", "ISO 9001 certified and Kuwait Labor Law compliant"],
// ];

// function WhoWeAre() {
//   return (
//     <section className={`bg-white ${SECTION_Y}`}>
//       <Container>
//         <div className="grid gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
//           <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
//             <motion.h2 variants={fadeUp} className={H2} style={{ color: C.navy }}>
//               Fast, reliable recruitment without the compliance risk.
//             </motion.h2>
//             <motion.p variants={fadeUp} className={`mt-5 xl:mt-6 max-w-[58ch] xl:max-w-[60ch] ${BODY} text-slate-600`}>
//               Star House Recruitment Company is a Kuwait-based agency trusted by the country's
//               organizations to source, screen and deploy skilled and semi-skilled workers from
//               28+ countries.
//             </motion.p>
//             <motion.p variants={fadeUp} className={`mt-4 max-w-[58ch] xl:max-w-[60ch] ${BODY} text-slate-600`}>
//               As a licensed, ISO 9001 certified agency, we have completed 20,000+ deployments for
//               300+ corporate clients, including single orders of up to 4,000 workers, all within
//               our 25–30 day timeline.
//             </motion.p>
//             <motion.div variants={fadeUp}>
//               <a
//                 href="/company-profile.pdf"
//                 download
//                 className={`${btnBase} mt-8 xl:mt-10 text-white focus-visible:outline-[#1d4fa0]`}
//                 style={{ background: C.navy }}
//               >
//                 <Sheen />
//                 <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
//                 <span className="relative">Download company profile</span>
//               </a>
//             </motion.div>
//           </motion.div>

//           <motion.dl variants={stagger(0.09, 0.1)} initial="hidden" whileInView="visible" viewport={VIEW}>
//             {facts.map(([k, v]) => (
//               <motion.div
//                 key={k}
//                 variants={fadeUp}
//                 className="grid gap-1 border-t border-slate-200 py-4 xl:py-5 transition-colors duration-300 hover:border-t-[#d1a125] sm:grid-cols-[150px_1fr] lg:grid-cols-[150px_1fr] xl:grid-cols-[180px_1fr] sm:gap-6 last:border-b"
//               >
//                 <dt className="text-[13.5px] xl:text-[15px] text-slate-500">{k}</dt>
//                 <dd className="text-[15px] xl:text-[16.5px] font-medium leading-relaxed" style={{ color: C.navy }}>{v}</dd>
//               </motion.div>
//             ))}
//           </motion.dl>
//         </div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    3. MISSION, VISION, VALUES
// ═══════════════════════════════ */
// const mvv = [
//   { title: "Our mission", body: "To deliver fast, reliable and compliant recruitment for businesses across Kuwait, connecting the right people to the right roles within 25–30 days, every time." },
//   { title: "Our vision", body: "To be Kuwait's most trusted manpower partner, recognized for speed, scale and ethical recruitment that benefits employers, workers and communities in 28+ countries." },
//   { title: "Our values", body: "Zero exploitation and full transparency. Strict compliance with Kuwait Labor Law and international standards. The same quality whether we place 10 workers or 4,000." },
// ];

// function MissionVisionValues() {
//   return (
//     <section className={SECTION_Y} style={{ background: C.mist }}>
//       <Container>
//         <SectionTitle title="What we stand for">
//           The principles behind every placement, with no shortcuts and no compromises.
//         </SectionTitle>
//         <motion.div
//           variants={stagger(0.15)}
//           initial="hidden"
//           whileInView="visible"
//           viewport={VIEW}
//           className="mt-10 lg:mt-12 xl:mt-14 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-slate-300/70"
//         >
//           {mvv.map((m) => (
//             <motion.div key={m.title} variants={fadeUp} className="group md:px-6 lg:px-8 xl:px-10 md:first:pl-0 md:last:pr-0">
//               <h3 className="font-display text-[22px] xl:text-[26px] font-semibold" style={{ color: C.navy }}>{m.title}</h3>
//               <motion.div
//                 variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.25, ease: EASE } } }}
//                 className="mt-3 h-[2px] w-10 xl:w-12 origin-left"
//                 style={{ background: C.gold }}
//               />
//               <p className="mt-4 text-[15px] xl:text-[16.5px] leading-[1.75] text-slate-600">{m.body}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    4. STATS
// ═══════════════════════════════ */
// const stats = [
//   { value: 20000, suffix: "+", label: "Successful deployments" },
//   { value: 300, suffix: "+", label: "Corporate clients" },
//   { value: 28, suffix: "+", label: "Countries covered" },
//   { value: 100, suffix: "+", label: "Mass campaigns executed" },
// ];

// function StatsBand() {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true, margin: "-80px" });
//   return (
//     <section ref={ref} className="relative py-12 sm:py-16 lg:py-16 xl:py-20" style={{ background: C.navy }}>
//       <motion.div
//         className="absolute inset-x-0 top-0 h-px origin-center"
//         style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }}
//         initial={{ scaleX: 0 }}
//         animate={inView ? { scaleX: 1 } : {}}
//         transition={{ duration: 1.4, ease: EASE }}
//       />
//       <Container>
//         <motion.dl
//           variants={stagger(0.12)}
//           initial="hidden"
//           animate={inView ? "visible" : "hidden"}
//           className="grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/15"
//         >
//           {stats.map((s) => (
//             <motion.div key={s.label} variants={fadeUp} className="flex flex-col lg:px-6 xl:px-10 lg:first:pl-0">
//               <dt className="order-2 mt-2 xl:mt-3 text-[13.5px] lg:text-[14.5px] xl:text-[16px] text-slate-300">{s.label}</dt>
//               <dd className="font-display text-[36px] sm:text-[48px] lg:text-[52px] xl:text-[62px] font-semibold leading-none tabular-nums text-white">
//                 <CountUp value={s.value} suffix={s.suffix} inView={inView} />
//               </dd>
//             </motion.div>
//           ))}
//         </motion.dl>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    5. HOW A DEPLOYMENT WORKS (scroll-linked progress rail)
// ═══════════════════════════════ */
// /* TODO: edit these stages to match Star House's real process */
// const process = [
//   { range: "Day 1", title: "Order confirmed", note: "Job orders, headcount and terms agreed with your team." },
//   { range: "Days 2–10", title: "Sourcing and screening", note: "Candidates shortlisted from our pool across 28+ countries." },
//   { range: "Days 11–20", title: "Documents and approvals", note: "Contracts, visas and compliance paperwork processed." },
//   { range: "Days 21–26", title: "Medical and travel", note: "Fitness checks completed and flights arranged." },
//   { range: "Days 27–30", title: "Arrival and handover", note: "Workers arrive in Kuwait and report to your site." },
// ];

// function HowWeWork() {
//   const ref = useRef(null);
//   const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
//   const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

//   return (
//     <section className={`bg-white ${SECTION_Y}`}>
//       <Container>
//         <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 xl:gap-20">
//           <SectionTitle title="How a deployment works" className="lg:sticky lg:top-28 lg:self-start">
//             Every order follows the same five stages, so you always know where your workers are
//             and when they arrive.
//           </SectionTitle>

//           <ol ref={ref} className="relative pl-9">
//             <span className="absolute bottom-0 left-[5px] top-0 w-px bg-slate-200" aria-hidden="true" />
//             <motion.span
//               className="absolute bottom-0 left-[5px] top-0 w-px origin-top"
//               style={{ scaleY, background: C.gold }}
//               aria-hidden="true"
//             />
//             {process.map((p) => (
//               <li
//                 key={p.title}
//                 className="relative grid gap-1 border-t border-slate-200 py-5 lg:py-6 xl:py-7 sm:grid-cols-[130px_1fr] xl:grid-cols-[160px_1fr] sm:gap-6 last:border-b"
//               >
//                 <motion.span
//                   className="absolute -left-9 top-[28px] lg:top-[33px] xl:top-[38px] h-[11px] w-[11px] rounded-full border-2"
//                   initial={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1" }}
//                   whileInView={{ backgroundColor: C.gold, borderColor: C.gold, scale: [1, 1.5, 1] }}
//                   viewport={{ once: true, margin: "-40% 0px -50% 0px" }}
//                   transition={{ duration: 0.5 }}
//                   aria-hidden="true"
//                 />
//                 <motion.p
//                   variants={fadeUp}
//                   initial="hidden"
//                   whileInView="visible"
//                   viewport={VIEW}
//                   className="font-display text-[20px] xl:text-[24px] font-semibold"
//                   style={{ color: C.royal }}
//                 >
//                   {p.range}
//                 </motion.p>
//                 <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW}>
//                   <h3 className="text-[16px] xl:text-[18.5px] font-semibold" style={{ color: C.navy }}>{p.title}</h3>
//                   <p className="mt-1 text-[14.5px] xl:text-[16px] leading-relaxed text-slate-600">{p.note}</p>
//                 </motion.div>
//               </li>
//             ))}
//           </ol>
//         </div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    6. TEAM
// ═══════════════════════════════ */
// /* TODO: add real names and photos when available */
// const team = [
//   { role: "General Manager", area: "Operations and strategy", bio: "Oversees company-wide recruitment operations, client relationships and compliance standards in Kuwait." },
//   { role: "Overseas Recruitment", area: "International sourcing", bio: "Manages talent pipelines across Asia and Africa and coordinates cross-border deployments." },
//   { role: "Client Relations", area: "Corporate accounts", bio: "Works with 300+ corporate clients across construction, hospitality, logistics and more." },
//   { role: "HR and Compliance", area: "Legal and documentation", bio: "Ensures full compliance with Kuwait Labor Law, visa processing and recruitment standards." },
// ];

// function LeadershipTeam() {
//   return (
//     <section className={SECTION_Y} style={{ background: C.mist }}>
//       <Container>
//         <SectionTitle title="The team behind every placement">
//           Specialists who manage each stage of your recruitment, from sourcing to deployment.
//         </SectionTitle>
//         <motion.div
//           variants={stagger(0.1)}
//           initial="hidden"
//           whileInView="visible"
//           viewport={VIEW}
//           className="mt-10 lg:mt-12 xl:mt-14 grid gap-x-6 xl:gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4"
//         >
//           {team.map((m) => (
//             <motion.div
//               key={m.role}
//               variants={fadeUp}
//               className="group border-t-2 border-[#0d2a56] pt-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d1a125]"
//             >
//               <h3
//                 className="font-display text-[19px] lg:text-[20px] xl:text-[23px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0]"
//                 style={{ color: C.navy }}
//               >
//                 {m.role}
//               </h3>
//               <p className="mt-1 text-[13.5px] xl:text-[15px] font-medium" style={{ color: C.royal }}>{m.area}</p>
//               <p className="mt-3 text-[14px] xl:text-[15.5px] leading-[1.7] text-slate-600">{m.bio}</p>
//             </motion.div>
//           ))}
//         </motion.div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    7. CREDENTIALS + CLIENTS
// ═══════════════════════════════ */
// const credentials = [
//   { icon: Shield, title: "Licensed recruitment agency", body: "Operating as a licensed manpower recruitment agency in Kuwait, with worker protection built into every contract." },
//   { icon: Award, title: "ISO 9001 certified", body: "A documented, audited quality system covering how we source, screen and deploy." },
//   { icon: CheckCircle, title: "Kuwait Labor Law compliant", body: "Transparent visa and documentation processing from the first interview to arrival." },
//   { icon: Users, title: "Ethical recruitment", body: "Zero exploitation and full transparency in how every worker is recruited, documented and deployed." },
// ];

// function PartnerCell({ partner: p }) {
//   const [failed, setFailed] = useState(false);
//   return (
//     <motion.div
//       variants={fadeUp}
//       className="group flex h-20 lg:h-24 xl:h-28 items-center justify-center bg-white p-4 transition-colors duration-300 hover:bg-[#f3f6fb]"
//     >
//       {p.logo && !failed ? (
//         <img
//           src={p.logo}
//           alt={p.name}
//           className="max-h-full max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
//           onError={() => setFailed(true)}
//         />
//       ) : (
//         <span className="text-center text-[13px] xl:text-[14.5px] font-semibold text-slate-500 transition-colors duration-300 group-hover:text-[#0d2a56]">
//           {p.name}
//         </span>
//       )}
//     </motion.div>
//   );
// }

// function Credentials() {
//   return (
//     <section className={`bg-white ${SECTION_Y}`}>
//       <Container>
//         <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 xl:gap-20">
//           <SectionTitle title="Certified, compliant and accountable" className="lg:sticky lg:top-28 lg:self-start">
//             Our licenses and standards reflect a zero-compromise approach to legal, ethical recruitment.
//           </SectionTitle>
//           <motion.ul variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={VIEW}>
//             {credentials.map(({ icon: Icon, title, body }) => (
//               <motion.li
//                 key={title}
//                 variants={fadeUp}
//                 className="group flex gap-4 xl:gap-5 border-t border-slate-200 py-5 lg:py-6 xl:py-7 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b"
//               >
//                 <span
//                   className="mt-0.5 flex h-10 w-10 xl:h-12 xl:w-12 flex-shrink-0 items-center justify-center rounded-md text-[#eccd76] transition-colors duration-300 group-hover:bg-[#d1a125] group-hover:text-[#081a38]"
//                   style={{ background: C.navy }}
//                 >
//                   <Icon size={19} color="currentColor" />
//                 </span>
//                 <div>
//                   <h3 className="text-[16px] xl:text-[18.5px] font-semibold" style={{ color: C.navy }}>{title}</h3>
//                   <p className="mt-1 max-w-[58ch] xl:max-w-[62ch] text-[14.5px] xl:text-[16px] leading-relaxed text-slate-600">{body}</p>
//                 </div>
//               </motion.li>
//             ))}
//           </motion.ul>
//         </div>

//         {/* Client logo wall */}
//         <div className="mt-14 lg:mt-16 xl:mt-20">
//           <SectionTitle
//             title="Trusted by leading organizations"
//             className="[&_h2]:text-[24px] sm:[&_h2]:text-[28px] xl:[&_h2]:text-[32px]"
//           />
//           <motion.div
//             variants={stagger(0.05)}
//             initial="hidden"
//             whileInView="visible"
//             viewport={VIEW}
//             className="mt-6 xl:mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-4"
//           >
//             {partners.map((p) => (
//               <PartnerCell key={p.name} partner={p} />
//             ))}
//           </motion.div>
//         </div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    8. CTA
// ═══════════════════════════════ */
// function CTABanner() {
//   return (
//     <section className="relative overflow-hidden py-16 sm:py-20 lg:py-20 xl:py-24" style={{ background: C.navyDark }}>
//       <StarOutline className="pointer-events-none absolute -left-[12%] top-1/2 w-[420px] lg:w-[500px] xl:w-[560px] -translate-y-1/2 opacity-[0.12]" />
//       <Container className="relative z-10">
//         <motion.div
//           variants={stagger(0.12)}
//           initial="hidden"
//           whileInView="visible"
//           viewport={VIEW}
//           className="max-w-[640px] xl:max-w-[720px]"
//         >
//           <motion.h2
//             variants={fadeUp}
//             className="font-display text-[30px] sm:text-[42px] lg:text-[46px] xl:text-[54px] font-semibold leading-[1.1] tracking-[-0.015em] text-white"
//           >
//             Ready to grow your workforce?
//           </motion.h2>
//           <motion.p variants={fadeUp} className="mt-4 xl:mt-5 text-[16px] lg:text-[17px] xl:text-[19px] leading-[1.7] text-slate-300">
//             Tell us how many people you need and by when. We reply within 24 hours with a
//             mobilization plan.
//           </motion.p>
//           <motion.div variants={fadeUp} className="mt-8 xl:mt-10 flex flex-col gap-3 sm:flex-row xl:gap-4">
//             <a
//               href={CONTACT.phoneHref}
//               className={`${btnBase} focus-visible:outline-[#eccd76]`}
//               style={{ background: C.gold, color: C.navyDark }}
//             >
//               <Sheen />
//               <Phone size={16} className="relative" />
//               <span className="relative">Call {CONTACT.phoneLabel}</span>
//             </a>
//             <a
//               href={`mailto:${CONTACT.email}`}
//               className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}
//             >
//               <Mail size={16} />
//               Email us
//             </a>
//           </motion.div>
//         </motion.div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    PAGE
// ═══════════════════════════════ */
// export default function About() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <div className="min-h-screen bg-white font-body antialiased selection:bg-[#d1a125]/30">
//         <ScrollProgress />
//         <Navbar />
//         <main>
//           <PageHero />
//           <WhoWeAre />
//           <MissionVisionValues />
//           <StatsBand />
//           <HowWeWork />
//           <LeadershipTeam />
//           <Credentials />
//           <CTABanner />
//         </main>
//         <Footer />
//         <style>{`
//           @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
//           .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
//           .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
//           html { scroll-behavior: smooth; }
//         `}</style>
//       </div>
//     </MotionConfig>
//   );
// }

import { useEffect, useRef, useState } from "react";
import {
  motion, MotionConfig, useInView, useScroll, useSpring, useReducedMotion, animate,
} from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronRight, Download, Phone, Mail, Shield, Award, CheckCircle, Users } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Container from "../components/ui/Container";
import { clientsData as partners } from "../mockData";
import directorImg from "../assets/person.jpg"; // adjust path if your assets folder is elsewhere

/* ─── Brand palette (from the Star House logo — same as Navbar / Footer / Hero) ─── */
const C = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  gold: "#d1a125",
  goldLight: "#eccd76",
  mist: "#f3f6fb",
};

/* TODO: replace with Star House's real contact details */
const CONTACT = {
  phoneLabel: "+965 0000 0000",
  phoneHref: "tel:+9650000000",
  email: "info@yourdomain.com",
};

/* ─── Shared spacing / type tokens (edit here to tune the whole page) ─── */
const SECTION_Y = "py-12 sm:py-16 lg:py-20 xl:py-24";
const H2 =
  "font-display font-semibold tracking-[-0.015em] leading-[1.12] text-[clamp(1.75rem,1.1rem+2.4vw,2.875rem)]";
const H2_SM =
  "font-display font-semibold tracking-[-0.015em] leading-[1.15] text-[clamp(1.5rem,1.1rem+1.4vw,2rem)]";
const BODY = "text-[15px] leading-[1.75] sm:text-[16px] xl:text-[17px]";
const STICKY = "lg:sticky lg:top-[calc(var(--header-h,108px)+24px)] lg:self-start";

/* ─── Motion vocabulary: one easing, two variants, reused everywhere ─── */
const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-60px" };
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};
const stagger = (gap = 0.1, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});
const lineReveal = {
  hidden: { y: "105%" },
  visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

/* ─── Animated outline star from the logo (draws in, then turns very slowly) ─── */
const starPoints = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r : R;
    return `${cx + rad * Math.cos(a)},${cy + rad * Math.sin(a)}`;
  }).join(" ");

function StarOutline({ className }) {
  return (
    <div className={className} aria-hidden="true">
      <motion.svg
        viewBox="0 0 200 200"
        fill="none"
        className="h-auto w-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 160, ease: "linear", repeat: Infinity }}
      >
        {[[95, 38], [72, 29], [49, 20]].map(([R, r], i) => (
          <motion.polygon
            key={R}
            points={starPoints(100, 100, R, r)}
            stroke={C.gold}
            strokeWidth="0.5"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2.2, delay: 0.3 + i * 0.35, ease: EASE }}
          />
        ))}
      </motion.svg>
    </div>
  );
}

/* ─── Thin gold reading-progress bar ─── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left"
      style={{ scaleX, background: `linear-gradient(90deg, ${C.gold}, ${C.goldLight})` }}
      aria-hidden="true"
    />
  );
}

function CountUp({ value, suffix = "", inView }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setN(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);
  return <>{n.toLocaleString()}{suffix}</>;
}

function SectionTitle({ title, children, light = false, small = false, className = "" }) {
  return (
    <motion.div className={className} variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
      <motion.h2 variants={fadeUp} className={small ? H2_SM : H2} style={{ color: light ? "#fff" : C.navy }}>
        {title}
      </motion.h2>
      {children && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 max-w-[52ch] text-[15px] leading-[1.7] sm:text-[16px] xl:mt-5 xl:max-w-[56ch] xl:text-[17px] ${
            light ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {children}
        </motion.p>
      )}
    </motion.div>
  );
}

const btnBase =
  "group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:w-auto sm:px-7 xl:px-8 xl:py-4 xl:text-[16px]";

const Sheen = () => (
  <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
);

/* ═══════════════════════════════
   1. HERO
═══════════════════════════════ */
const trust = [
  { icon: Shield, label: "Licensed Manpower Recruitment Agency" },
  { icon: Award, label: "ISO 9001 Certified" },
  { icon: CheckCircle, label: "Kuwait Labor Law Compliant" },
];

function PageHero() {
  return (
    <section
      className="relative overflow-hidden pb-12 pt-10 sm:pb-14 sm:pt-12 lg:pb-16 lg:pt-14 xl:pb-20 xl:pt-16"
      style={{ background: C.navyDark }}
    >
      <StarOutline className="pointer-events-none absolute -right-[20%] top-1/2 w-[min(680px,95vw)] -translate-y-1/2 opacity-[0.12]" />
      <Container className="relative z-10">
        <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
          <motion.nav
            variants={fadeUp}
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-2 text-[13px] text-slate-400 lg:mb-6 xl:text-[14px]"
          >
            <Link to="/" className="transition-colors hover:text-white">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className="text-white" aria-current="page">About us</span>
          </motion.nav>

          <h1 className="font-display font-semibold leading-[1.06] tracking-[-0.02em] text-white text-[clamp(2.125rem,1.2rem+4vw,3.75rem)]">
            {["About Star House", "Recruitment Company"].map((t) => (
              <span key={t} className="block overflow-hidden pb-[0.1em]">
                <motion.span className="block" variants={lineReveal}>{t}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-[54ch] text-[clamp(16px,0.9vw+13px,18px)] leading-[1.7] text-slate-300 lg:mt-5"
          >
            We deliver pre-screened talent from 28+ countries to Kuwait's leading companies: fast,
            compliant and at scale.
          </motion.p>

          <motion.ul
            variants={stagger(0.08)}
            className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-8 lg:mt-8 xl:mt-9 xl:gap-x-10"
          >
            {trust.map(({ icon: Icon, label }) => (
              <motion.li
                key={label}
                variants={fadeUp}
                className="flex items-center gap-2 text-[13.5px] text-slate-300 lg:text-[14px] xl:text-[15px]"
              >
                <Icon size={16} style={{ color: C.gold }} className="flex-shrink-0" aria-hidden="true" />
                {label}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </Container>

      {/* Gold hairline that draws across the bottom edge */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-px origin-left"
        style={{ background: `linear-gradient(90deg, ${C.gold}, rgba(209,161,37,0))` }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.4, ease: EASE }}
      />
    </section>
  );
}

/* ═══════════════════════════════
   2. WHO WE ARE
═══════════════════════════════ */
const facts = [
  ["Headquarters", "Hawalli, Kuwait"],
  ["Recruits from", "28+ countries across Asia, Africa, Europe and the Middle East"],
  ["Typical deployment", "25–30 days from confirmed order"],
  ["Largest single order", "4,000 workers mobilized"],
  ["Sectors", "Construction, hospitality, healthcare, security, logistics, retail and domestic services"],
  ["Standards", "ISO 9001 certified and Kuwait Labor Law compliant"],
];

function WhoWeAre() {
  return (
    <section className={`bg-white ${SECTION_Y}`} aria-labelledby="who-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
            <motion.h2 id="who-heading" variants={fadeUp} className={H2} style={{ color: C.navy }}>
              Fast, reliable recruitment without the compliance risk.
            </motion.h2>
            <motion.p variants={fadeUp} className={`mt-5 max-w-[58ch] xl:mt-6 ${BODY} text-slate-600`}>
              Star House Recruitment Company is a Kuwait-based agency trusted by the country's
              organizations to source, screen and deploy skilled and semi-skilled workers from
              28+ countries.
            </motion.p>
            <motion.p variants={fadeUp} className={`mt-4 max-w-[58ch] ${BODY} text-slate-600`}>
              As a licensed, ISO 9001 certified agency, we have completed 20,000+ deployments for
              300+ corporate clients, including single orders of up to 4,000 workers, all within
              our 25–30 day timeline.
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 xl:mt-10">
              {/* TODO: make sure /company-profile.pdf exists in your public folder */}
              <a
                href="/company-profile.pdf"
                download
                className={`${btnBase} text-white focus-visible:outline-[#1d4fa0]`}
                style={{ background: C.navy }}
              >
                <Sheen />
                <Download size={16} className="relative transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
                <span className="relative">Download company profile</span>
              </a>
            </motion.div>
          </motion.div>

          <motion.dl variants={stagger(0.09, 0.1)} initial="hidden" whileInView="visible" viewport={VIEW}>
            {facts.map(([k, v]) => (
              <motion.div
                key={k}
                variants={fadeUp}
                className="grid gap-1 border-t border-slate-200 py-4 transition-colors duration-300 last:border-b hover:border-t-[#d1a125] sm:grid-cols-[150px_1fr] sm:gap-6 xl:grid-cols-[180px_1fr] xl:py-5"
              >
                <dt className="text-[13.5px] text-slate-500 xl:text-[15px]">{k}</dt>
                <dd className="text-[15px] font-medium leading-relaxed xl:text-[16.5px]" style={{ color: C.navy }}>{v}</dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   3. MISSION, VISION, VALUES
═══════════════════════════════ */
/* TODO: replace with the real director name, title and message */
const DIRECTOR = {
  name: "  AHMED MI DAWOUD",
  title: "Managing Director",
  quote: "Building workforce trust across borders.",
  paragraphs: [
    "When a company asks us for workers, it is really asking for certainty: the right people, legally mobilized, on the date we promised.",
    "That is the standard we hold ourselves to on every order, whether it is ten workers or four thousand. Our clients stay with us because we deliver it consistently.",
  ],
};

function DirectorMessage() {
  return (
    <section
      className={`relative overflow-hidden ${SECTION_Y}`}
      style={{ background: C.navyDark }}
      aria-labelledby="director-heading"
    >
      <StarOutline className="pointer-events-none absolute -right-[18%] top-1/2 w-[min(640px,95vw)] -translate-y-1/2 opacity-[0.1]" />
      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16 xl:gap-24">
          {/* Large portrait with offset gold frame */}
          <motion.figure
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEW}
            className="relative mx-auto w-full max-w-[480px] lg:mx-0 lg:max-w-none"
          >
            <div
              className="absolute -bottom-3 -right-3 h-full w-full rounded-lg border sm:-bottom-4 sm:-right-4"
              style={{ borderColor: C.gold }}
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-slate-800">
              <img
                src={directorImg}
                alt={`${DIRECTOR.name}, ${DIRECTOR.title} of Star House Recruitment Company`}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081a38] via-transparent to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                <p className="font-display text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] font-semibold leading-tight text-white">
                  {DIRECTOR.name}
                </p>
                <p className="mt-1 text-[14px] font-medium xl:text-[15px]" style={{ color: C.goldLight }}>
                  {DIRECTOR.title}
                </p>
              </figcaption>
            </div>
          </motion.figure>

          {/* Message */}
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW}>
            <motion.h2 id="director-heading" variants={fadeUp} className={`${H2_SM} text-slate-300`}>
              A message from our Managing Director
            </motion.h2>
            <motion.blockquote
              variants={fadeUp}
              className="mt-6 border-l-2 pl-5 sm:pl-7 xl:mt-8"
              style={{ borderColor: C.gold }}
            >
              <p className="font-display text-[clamp(1.5rem,1.05rem+2vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.01em] text-white">
                {DIRECTOR.quote}
              </p>
            </motion.blockquote>
            <div className="mt-7 max-w-[58ch] space-y-4 xl:mt-9">
              {DIRECTOR.paragraphs.map((p) => (
                <motion.p key={p} variants={fadeUp} className={`${BODY} text-slate-300`}>
                  {p}
                </motion.p>
              ))}
            </div>
            <motion.p variants={fadeUp} className="mt-8 xl:mt-10">
              <span className="font-display text-[20px] font-semibold text-white xl:text-[22px]">{DIRECTOR.name}</span>
              <span className="mt-1 block text-[14px] xl:text-[15px]" style={{ color: C.goldLight }}>
                {DIRECTOR.title}, Star House Recruitment Company
              </span>
            </motion.p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

const mvv = [
  { title: "Our mission", body: "To deliver fast, reliable and compliant recruitment for businesses across Kuwait, connecting the right people to the right roles within 25–30 days, every time." },
  { title: "Our vision", body: "To be Kuwait's most trusted manpower partner, recognized for speed, scale and ethical recruitment that benefits employers, workers and communities in 28+ countries." },
  { title: "Our values", body: "Zero exploitation and full transparency. Strict compliance with Kuwait Labor Law and international standards. The same quality whether we place 10 workers or 4,000." },
];

function MissionVisionValues() {
  return (
    <section className={SECTION_Y} style={{ background: C.mist }}>
      <Container>
        <SectionTitle title="What we stand for">
          The principles behind every placement, with no shortcuts and no compromises.
        </SectionTitle>
        <motion.div
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW}
          className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-slate-300/70 lg:mt-12 xl:mt-14"
        >
          {mvv.map((m) => (
            <motion.div key={m.title} variants={fadeUp} className="md:px-6 md:first:pl-0 md:last:pr-0 lg:px-8 xl:px-10">
              <h3 className="font-display text-[22px] font-semibold xl:text-[26px]" style={{ color: C.navy }}>{m.title}</h3>
              <motion.div
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.25, ease: EASE } } }}
                className="mt-3 h-[2px] w-10 origin-left xl:w-12"
                style={{ background: C.gold }}
              />
              <p className="mt-4 text-[15px] leading-[1.75] text-slate-600 xl:text-[16.5px]">{m.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   4. STATS
═══════════════════════════════ */
const stats = [
  { value: 20000, suffix: "+", label: "Successful deployments" },
  { value: 300, suffix: "+", label: "Corporate clients" },
  { value: 28, suffix: "+", label: "Countries covered" },
  { value: 100, suffix: "+", label: "Mass campaigns executed" },
];

function StatsBand() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section ref={ref} className="relative py-12 sm:py-14 lg:py-16 xl:py-20" style={{ background: C.navy }} aria-label="Company statistics">
      <motion.div
        className="absolute inset-x-0 top-0 h-px origin-center"
        style={{ background: `linear-gradient(90deg, transparent, ${C.gold}, transparent)` }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 1.4, ease: EASE }}
      />
      <Container>
        <motion.dl
          variants={stagger(0.12)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-white/15"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="flex flex-col lg:px-6 lg:first:pl-0 xl:px-10">
              <dt className="order-2 mt-2 text-[13.5px] text-slate-300 lg:text-[14.5px] xl:mt-3 xl:text-[16px]">{s.label}</dt>
              <dd className="font-display text-[clamp(2.25rem,1.4rem+3.4vw,3.875rem)] font-semibold leading-none tabular-nums text-white">
                <CountUp value={s.value} suffix={s.suffix} inView={inView} />
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   5. HOW A DEPLOYMENT WORKS (scroll-linked progress rail)
═══════════════════════════════ */
/* TODO: edit these stages to match Star House's real process */
const process = [
  { range: "Day 1", title: "Order confirmed", note: "Job orders, headcount and terms agreed with your team." },
  { range: "Days 2–10", title: "Sourcing and screening", note: "Candidates shortlisted from our pool across 28+ countries." },
  { range: "Days 11–20", title: "Documents and approvals", note: "Contracts, visas and compliance paperwork processed." },
  { range: "Days 21–26", title: "Medical and travel", note: "Fitness checks completed and flights arranged." },
  { range: "Days 27–30", title: "Arrival and handover", note: "Workers arrive in Kuwait and report to your site." },
];

function HowWeWork() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <section className={`bg-white ${SECTION_Y}`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 xl:gap-20">
          <SectionTitle title="How a deployment works" className={STICKY}>
            Every order follows the same five stages, so you always know where your workers are
            and when they arrive.
          </SectionTitle>

          <ol ref={ref} className="relative pl-9">
            <span className="absolute bottom-0 left-[5px] top-0 w-px bg-slate-200" aria-hidden="true" />
            <motion.span
              className="absolute bottom-0 left-[5px] top-0 w-px origin-top"
              style={{ scaleY, background: C.gold }}
              aria-hidden="true"
            />
            {process.map((p) => (
              <li
                key={p.title}
                className="grid gap-1 border-t border-slate-200 py-5 last:border-b sm:grid-cols-[130px_1fr] sm:gap-6 lg:py-6 xl:grid-cols-[160px_1fr] xl:py-7"
              >
                {/* Dot is positioned against the range text, so it stays aligned at every size */}
                <div className="relative font-display text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] leading-[1.4]">
                  <motion.span
                    className="absolute -left-9 top-[0.45em] h-[11px] w-[11px] rounded-full border-2"
                    initial={{ backgroundColor: "#ffffff", borderColor: "#cbd5e1" }}
                    whileInView={{ backgroundColor: C.gold, borderColor: C.gold, scale: [1, 1.5, 1] }}
                    viewport={{ once: true, margin: "-40% 0px -50% 0px" }}
                    transition={{ duration: 0.5 }}
                    aria-hidden="true"
                  />
                  <motion.p
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEW}
                    className="font-semibold"
                    style={{ color: C.royal }}
                  >
                    {p.range}
                  </motion.p>
                </div>
                <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW}>
                  <h3 className="text-[16px] font-semibold xl:text-[18.5px]" style={{ color: C.navy }}>{p.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-relaxed text-slate-600 xl:text-[16px]">{p.note}</p>
                </motion.div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   6. TEAM
═══════════════════════════════ */
/* TODO: add real names and photos when available */
const team = [
  { role: "General Manager", area: "Operations and strategy", bio: "Oversees company-wide recruitment operations, client relationships and compliance standards in Kuwait." },
  { role: "Overseas Recruitment", area: "International sourcing", bio: "Manages talent pipelines across Asia and Africa and coordinates cross-border deployments." },
  { role: "Client Relations", area: "Corporate accounts", bio: "Works with 300+ corporate clients across construction, hospitality, logistics and more." },
  { role: "HR and Compliance", area: "Legal and documentation", bio: "Ensures full compliance with Kuwait Labor Law, visa processing and recruitment standards." },
];

function LeadershipTeam() {
  return (
    <section className={SECTION_Y} style={{ background: C.mist }}>
      <Container>
        <SectionTitle title="The team behind every placement">
          Specialists who manage each stage of your recruitment, from sourcing to deployment.
        </SectionTitle>
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW}
          className="mt-10 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 xl:mt-14 xl:gap-x-8"
        >
          {team.map((m) => (
            <motion.div
              key={m.role}
              variants={fadeUp}
              className="group border-t-2 border-[#0d2a56] pt-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d1a125]"
            >
              <h3
                className="font-display text-[19px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0] lg:text-[20px] xl:text-[23px]"
                style={{ color: C.navy }}
              >
                {m.role}
              </h3>
              <p className="mt-1 text-[13.5px] font-medium xl:text-[15px]" style={{ color: C.royal }}>{m.area}</p>
              <p className="mt-3 text-[14px] leading-[1.7] text-slate-600 xl:text-[15.5px]">{m.bio}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   7. CREDENTIALS + CLIENTS
═══════════════════════════════ */
const credentials = [
  { icon: Shield, title: "Licensed recruitment agency", body: "Operating as a licensed manpower recruitment agency in Kuwait, with worker protection built into every contract." },
  { icon: Award, title: "ISO 9001 certified", body: "A documented, audited quality system covering how we source, screen and deploy." },
  { icon: CheckCircle, title: "Kuwait Labor Law compliant", body: "Transparent visa and documentation processing from the first interview to arrival." },
  { icon: Users, title: "Ethical recruitment", body: "Zero exploitation and full transparency in how every worker is recruited, documented and deployed." },
];

function PartnerCell({ partner: p }) {
  const [failed, setFailed] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      className="group flex h-20 items-center justify-center bg-white p-4 transition-colors duration-300 hover:bg-[#f3f6fb] lg:h-24 xl:h-28"
    >
      {p.logo && !failed ? (
        <img
          src={p.logo}
          alt={p.name}
          loading="lazy"
          className="max-h-full max-w-full object-contain opacity-70 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-center text-[13px] font-semibold text-slate-500 transition-colors duration-300 group-hover:text-[#0d2a56] xl:text-[14.5px]">
          {p.name}
        </span>
      )}
    </motion.div>
  );
}

function Credentials() {
  const hasPartners = Array.isArray(partners) && partners.length > 0;
  return (
    <section className={`bg-white ${SECTION_Y}`}>
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 xl:gap-20">
          <SectionTitle title="Certified, compliant and accountable" className={STICKY}>
            Our licenses and standards reflect a zero-compromise approach to legal, ethical recruitment.
          </SectionTitle>
          <motion.ul variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={VIEW}>
            {credentials.map(({ icon: Icon, title, body }) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="group flex gap-4 border-t border-slate-200 py-5 transition-colors duration-300 last:border-b hover:border-t-[#d1a125] lg:py-6 xl:gap-5 xl:py-7"
              >
                <span
                  className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md text-[#eccd76] transition-colors duration-300 group-hover:bg-[#d1a125] group-hover:text-[#081a38] xl:h-12 xl:w-12"
                  style={{ background: C.navy }}
                >
                  <Icon size={19} color="currentColor" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[16px] font-semibold xl:text-[18.5px]" style={{ color: C.navy }}>{title}</h3>
                  <p className="mt-1 max-w-[58ch] text-[14.5px] leading-relaxed text-slate-600 xl:max-w-[62ch] xl:text-[16px]">{body}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* Client logo wall */}
        {hasPartners && (
          <div className="mt-14 lg:mt-16 xl:mt-20">
            <SectionTitle title="Trusted by leading organizations" small />
            <motion.div
              variants={stagger(0.05)}
              initial="hidden"
              whileInView="visible"
              viewport={VIEW}
              className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-slate-200 bg-slate-200 sm:grid-cols-3 lg:grid-cols-4 xl:mt-8"
            >
              {partners.map((p) => (
                <PartnerCell key={p.name} partner={p} />
              ))}
            </motion.div>
          </div>
        )}
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   8. CTA
═══════════════════════════════ */
function CTABanner() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24" style={{ background: C.navyDark }}>
      <StarOutline className="pointer-events-none absolute -left-[20%] top-1/2 w-[min(560px,90vw)] -translate-y-1/2 opacity-[0.12]" />
      <Container className="relative z-10">
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW}
          className="max-w-[640px] xl:max-w-[720px]"
        >
          <motion.h2
            variants={fadeUp}
            className="font-display font-semibold leading-[1.1] tracking-[-0.015em] text-white text-[clamp(1.875rem,1.1rem+3.2vw,3.375rem)]"
          >
            Ready to grow your workforce?
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[16px] leading-[1.7] text-slate-300 lg:text-[17px] xl:mt-5 xl:text-[19px]">
            Tell us how many people you need and by when. We reply within 24 hours with a
            mobilization plan.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-8 flex flex-col gap-3 sm:flex-row xl:mt-10 xl:gap-4">
            <a
              href={CONTACT.phoneHref}
              className={`${btnBase} focus-visible:outline-[#eccd76]`}
              style={{ background: C.gold, color: C.navyDark }}
            >
              <Sheen />
              <Phone size={16} className="relative" aria-hidden="true" />
              <span className="relative">Call {CONTACT.phoneLabel}</span>
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}
            >
              <Mail size={16} aria-hidden="true" />
              Email us
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   PAGE
═══════════════════════════════ */
export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-white font-body antialiased selection:bg-[#d1a125]/30">
        <ScrollProgress />
        <Navbar />
        <main>
          <PageHero />
          <WhoWeAre />
          <DirectorMessage />
          <MissionVisionValues />
          <StatsBand />
          <HowWeWork />
          <LeadershipTeam />
          <Credentials />
          <CTABanner />
        </main>
        <Footer />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
          .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
          .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
          @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
        `}</style>
      </div>
    </MotionConfig>
  );
}