// // import { motion, useScroll, useTransform } from "framer-motion";
// // import { useRef } from "react";
// // import {
// //   ClipboardList, Search, UserCheck,
// //   MessageSquare, CheckSquare, HeartHandshake,
// //   ArrowRight, Clock, BadgeCheck, UserCog,
// // } from "lucide-react";
// // import Container from "../ui/Container";
// // import SectionHeading from "../ui/SectionHeading";
// // import { useNavigate } from "react-router-dom";

// // // ─── Data ────────────────────────────────────────────────────────────────────

// // const PHASES = {
// //   groundwork: { label: "Phase 1", name: "Groundwork", color: "#12233F" },
// //   outcome: { label: "Phase 2", name: "Client-facing", color: "#8A6A18" },
// // };

// // const STEPS = [
// //   {
// //     code: "CP-01",
// //     phase: "groundwork",
// //     icon: ClipboardList,
// //     title: "Requirement Analysis",
// //     description: "In-depth consultation to understand job roles, skills, culture fit, and timelines.",
// //   },
// //   {
// //     code: "CP-02",
// //     phase: "groundwork",
// //     icon: Search,
// //     title: "Candidate Sourcing",
// //     description: "Leveraging our database and active global networks to identify best-matched candidates.",
// //   },
// //   {
// //     code: "CP-03",
// //     phase: "groundwork",
// //     icon: UserCheck,
// //     title: "Screening & Vetting",
// //     description: "Rigorous background checks, skills assessments, and reference verification for every shortlist.",
// //   },
// //   {
// //     code: "CP-04",
// //     phase: "outcome",
// //     icon: MessageSquare,
// //     title: "Structured Interviews",
// //     description: "We coordinate and facilitate structured interview rounds between clients and top candidates.",
// //   },
// //   {
// //     code: "CP-05",
// //     phase: "outcome",
// //     icon: CheckSquare,
// //     title: "Placement",
// //     description: "Seamless onboarding including documentation, visa processing, and relocation assistance.",
// //   },
// //   {
// //     code: "CP-06",
// //     phase: "outcome",
// //     icon: HeartHandshake,
// //     title: "Follow-Up",
// //     description: "Post-placement monitoring to ensure long-term success for both employers and employees.",
// //   },
// // ];

// // const GUARANTEES = [
// //   { icon: Clock, text: "7–14 day avg. time-to-fill" },
// //   { icon: BadgeCheck, text: "Replacement guarantee" },
// //   { icon: UserCog, text: "Dedicated account manager" },
// // ];

// // // ─── Stamp node ──────────────────────────────────────────────────────────────

// // function StampNode({ step, index }) {
// //   const Icon = step.icon;
// //   const color = PHASES[step.phase].color;
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, scale: 0.7 }}
// //       whileInView={{ opacity: 1, scale: 1 }}
// //       viewport={{ once: true, margin: "-40px" }}
// //       transition={{ duration: 0.45, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
// //       className="relative w-[74px] h-[74px] rounded-full flex items-center justify-center flex-shrink-0 bg-[#EFF1F5]"
// //       style={{ border: `2px dashed ${color}55` }}
// //     >
// //       <div
// //         className="w-[58px] h-[58px] rounded-full flex flex-col items-center justify-center bg-white"
// //         style={{ border: `1.5px solid ${color}` }}
// //       >
// //         <Icon size={17} strokeWidth={1.8} style={{ color }} />
// //         <span
// //           className="font-['JetBrains_Mono'] text-[9px] font-semibold tracking-wide mt-0.5"
// //           style={{ color }}
// //         >
// //           {step.code}
// //         </span>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // // ─── Content block ───────────────────────────────────────────────────────────

// // function StepContent({ step, align }) {
// //   const color = PHASES[step.phase].color;
// //   return (
// //     <div className={align === "right" ? "lg:text-right" : "lg:text-left"}>
// //       <p
// //         className="font-['JetBrains_Mono'] text-[10px] tracking-widest uppercase mb-1.5"
// //         style={{ color }}
// //       >
// //         {PHASES[step.phase].label}
// //       </p>
// //       <h3 className="font-['Fraunces'] font-semibold text-[19px] sm:text-[21px] text-[#0B1220] mb-1.5 leading-snug">
// //         {step.title}
// //       </h3>
// //       <p className="text-[13.5px] text-[#5B6472] leading-relaxed max-w-sm lg:max-w-none lg:ml-0" style={align === "right" ? { marginLeft: "auto" } : {}}>
// //         {step.description}
// //       </p>
// //     </div>
// //   );
// // }

// // // ─── Main Section ────────────────────────────────────────────────────────────

// // export default function RecruitmentProcessSection() {
// //   const navigate = useNavigate();
// //   const sectionRef = useRef(null);
// //   const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
// //   const lineScaleY = useTransform(scrollYProgress, [0.08, 0.75], [0, 1]);

// //   return (
// //     <section ref={sectionRef} className="relative py-20 sm:py-28 bg-[#EFF1F5] overflow-hidden">
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=JetBrains+Mono:wght@400;500;600&display=swap');
// //       `}</style>

// //       <Container className="relative z-10">
// //         <SectionHeading
// //           tag="How We Work"
// //           title={<>The Checkpoint <span className="text-[#12233F]">Trail</span></>}
// //           subtitle="Six checkpoints, two phases — from the first consultation to the follow-up call, every hire moves through the same route."
// //         />

// //         {/* ── Desktop zigzag spine ─────────────────────────────────────── */}
// //         <div className="relative mt-16 hidden lg:block">
// //           <div className="absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2" style={{ background: "#D7DCE5" }}>
// //             <motion.div
// //               className="absolute inset-0 origin-top"
// //               style={{ background: "#12233F", scaleY: lineScaleY, transformOrigin: "top" }}
// //             />
// //           </div>

// //           <div className="flex flex-col gap-14">
// //             {STEPS.map((step, i) => {
// //               const isEven = i % 2 === 0;
// //               return (
// //                 <div key={step.code} className="grid grid-cols-[1fr_74px_1fr] items-center gap-8">
// //                   {isEven ? (
// //                     <>
// //                       <StepContent step={step} align="right" />
// //                       <div className="flex justify-center relative z-10">
// //                         <StampNode step={step} index={i} />
// //                       </div>
// //                       <div />
// //                     </>
// //                   ) : (
// //                     <>
// //                       <div />
// //                       <div className="flex justify-center relative z-10">
// //                         <StampNode step={step} index={i} />
// //                       </div>
// //                       <StepContent step={step} align="left" />
// //                     </>
// //                   )}
// //                 </div>
// //               );
// //             })}
// //           </div>
// //         </div>

// //         {/* ── Mobile / tablet rail list ────────────────────────────────── */}
// //         <div className="mt-14 lg:hidden">
// //           <div className="relative pl-[37px]">
// //             <div className="absolute left-[36px] top-2 bottom-2 w-px" style={{ background: "#D7DCE5" }} />
// //             <div className="flex flex-col gap-10">
// //               {STEPS.map((step, i) => (
// //                 <div key={step.code} className="relative flex gap-5 items-start">
// //                   <div className="flex-shrink-0 -ml-[37px]">
// //                     <StampNode step={step} index={i} />
// //                   </div>
// //                   <div className="pt-1">
// //                     <StepContent step={step} align="left" />
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* ── Clearance panel ──────────────────────────────────────────── */}
// //         <motion.div
// //           initial={{ opacity: 0, y: 22 }}
// //           whileInView={{ opacity: 1, y: 0 }}
// //           viewport={{ once: true }}
// //           transition={{ delay: 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
// //           className="mt-16 sm:mt-20 relative rounded-lg overflow-hidden"
// //           style={{ background: "#12233F" }}
// //         >
// //           <div
// //             className="absolute -top-8 -right-8 w-32 h-32 pointer-events-none"
// //             style={{
// //               background: "linear-gradient(135deg, transparent 48%, #C9A227 50%, #8A6A18 100%)",
// //               clipPath: "polygon(35% 0, 100% 0, 100% 65%)",
// //             }}
// //           />
// //           <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-9 flex flex-col md:flex-row items-center justify-between gap-7">
// //             <div className="flex items-center gap-4">
// //               <div
// //                 className="w-14 h-14 rounded-full flex flex-col items-center justify-center flex-shrink-0"
// //                 style={{ border: "1.5px dashed #C9A227" }}
// //               >
// //                 <span className="font-['Fraunces'] font-semibold text-white text-[15px] leading-none">7–14</span>
// //                 <span className="font-['JetBrains_Mono'] text-[8px] text-[#C9A227] uppercase mt-0.5">days</span>
// //               </div>
// //               <div>
// //                 <p className="font-['JetBrains_Mono'] text-[10px] tracking-widest text-[#C9A227] uppercase mb-1">
// //                   Average clearance time
// //                 </p>
// //                 <p className="text-[13px] text-white/70">From first brief to signed offer.</p>
// //               </div>
// //             </div>

// //             <div className="hidden md:block w-px h-12 bg-white/15" />

// //             <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
// //               {GUARANTEES.map(({ icon: Icon, text }) => (
// //                 <div key={text} className="flex items-center gap-2">
// //                   <Icon size={14} strokeWidth={2} className="text-[#C9A227] flex-shrink-0" />
// //                   <span className="text-[12.5px] text-white/80 whitespace-nowrap">{text}</span>
// //                 </div>
// //               ))}
// //             </div>

// //             <div className="hidden md:block w-px h-12 bg-white/15" />

// //             <motion.button
// //               whileHover={{ y: -1 }}
// //               whileTap={{ scale: 0.98 }}
// //               onClick={() => navigate("/contact")}
// //               className="group flex items-center justify-center gap-2 bg-[#C9A227] text-[#12233F] text-[13px] font-semibold px-6 py-3 rounded-md transition-colors duration-200 hover:bg-white w-full sm:w-auto flex-shrink-0"
// //             >
// //               Start hiring
// //               <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
// //             </motion.button>
// //           </div>
// //         </motion.div>
// //       </Container>
// //     </section>
// //   );
// // }


// import { motion } from "framer-motion";
// import {
//   ClipboardList, Search, UserCheck,
//   MessageSquare, CheckSquare, HeartHandshake,
//   ArrowRight, Clock, BadgeCheck, UserCog,
// } from "lucide-react";
// import Container from "../ui/Container";
// import SectionHeading from "../ui/SectionHeading";
// import { useNavigate } from "react-router-dom";

// /* ─── Brand palette (matches Navbar.jsx / Footer.jsx / HeroSection.jsx / StatsSection.jsx / AboutPreviewSection.jsx) ─── */
// const BRAND = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#d1a125",
// };

// const STEPS = [
//   { code: "01", phase: "groundwork", icon: ClipboardList,  title: "Requirement Analysis", description: "In-depth consultation to understand job roles, skills, culture fit, and timelines." },
//   { code: "02", phase: "groundwork", icon: Search,         title: "Candidate Sourcing",   description: "Leveraging our database and active global networks to identify best-matched candidates." },
//   { code: "03", phase: "groundwork", icon: UserCheck,      title: "Screening & Vetting",  description: "Rigorous background checks, skills assessments, and reference verification for every shortlist." },
//   { code: "04", phase: "outcome",    icon: MessageSquare,  title: "Structured Interviews", description: "We coordinate and facilitate structured interview rounds between clients and top candidates." },
//   { code: "05", phase: "outcome",    icon: CheckSquare,    title: "Placement",            description: "Seamless onboarding including documentation, visa processing, and relocation assistance." },
//   { code: "06", phase: "outcome",    icon: HeartHandshake, title: "Follow-Up",            description: "Post-placement monitoring to ensure long-term success for both employers and employees." },
// ];

// const GUARANTEES = [
//   { icon: Clock, text: "7–14 day avg. time-to-fill" },
//   { icon: BadgeCheck, text: "Replacement guarantee" },
//   { icon: UserCog, text: "Dedicated account manager" },
// ];

// // ─── One step within a phase band ─────────────────────────────────────────

// function StepItem({ step, dark, index }) {
//   const Icon = step.icon;
//   const accent = dark ? BRAND.gold : BRAND.navy;
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 14 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, margin: "-40px" }}
//       transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
//       className="flex-1 min-w-0"
//     >
//       <div className="flex items-center gap-2.5 mb-3">
//         <Icon size={17} strokeWidth={1.8} style={{ color: accent }} />
//         <span
//           className="text-[11px] font-bold tracking-wider"
//           style={{ color: dark ? "rgba(255,255,255,0.35)" : "rgba(13,42,86,0.35)" }}
//         >
//           {step.code}
//         </span>
//       </div>
//       <h3
//         className={`font-bold text-[15.5px] mb-1.5 leading-snug ${dark ? "text-white" : "text-gray-900"}`}
//       >
//         {step.title}
//       </h3>
//       <p className={`text-[13px] leading-relaxed ${dark ? "text-white/55" : "text-gray-500"}`}>
//         {step.description}
//       </p>
//     </motion.div>
//   );
// }

// // ─── A phase band: numeral + label on the side, steps in a row ────────────

// function PhaseBand({ numeral, label, name, steps, dark }) {
//   return (
//     <div
//       className="rounded-[18px] px-6 py-8 sm:px-9 sm:py-10"
//       style={{ background: dark ? BRAND.navyDark : "rgba(13,42,86,0.035)" }}
//     >
//       <div className="flex flex-col lg:flex-row lg:items-start gap-6 lg:gap-10">
//         {/* Phase marker */}
//         <div className="flex lg:flex-col items-center lg:items-start gap-3 lg:gap-1 lg:w-[160px] flex-shrink-0">
//           <span
//             className="font-black leading-none"
//             style={{
//               fontSize: "48px",
//               fontFamily: "'Playfair Display', Georgia, serif",
//               color: dark ? BRAND.gold : BRAND.navy,
//               opacity: dark ? 0.9 : 0.85,
//             }}
//           >
//             {numeral}
//           </span>
//           <div>
//             <p className={`text-[11px] font-bold uppercase tracking-widest ${dark ? "text-white/45" : "text-gray-400"}`}>
//               {label}
//             </p>
//             <p className={`text-[14px] font-bold ${dark ? "text-white" : "text-gray-900"}`}>{name}</p>
//           </div>
//         </div>

//         {/* Steps */}
//         <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 pt-1">
//           {steps.map((step, i) => (
//             <StepItem key={step.code} step={step} dark={dark} index={i} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Main Section ────────────────────────────────────────────────────────────

// export default function RecruitmentProcessSection() {
//   const navigate = useNavigate();
//   const groundwork = STEPS.filter((s) => s.phase === "groundwork");
//   const outcome = STEPS.filter((s) => s.phase === "outcome");

//   return (
//     <section className="relative py-20 sm:py-28 bg-white">
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
//       `}</style>

//       <Container className="relative z-10">
//         <SectionHeading
//           tag="How We Work"
//           title={<>Two phases, <span style={{ color: BRAND.royal }}>one process</span></>}
//           subtitle="From the first consultation to the follow-up call, every hire moves through the same six steps."
//         />

//         <div className="mt-14 flex flex-col gap-4">
//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-60px" }}
//             transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
//           >
//             <PhaseBand numeral="01" label="Phase 1" name="Groundwork" steps={groundwork} dark={false} />
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 16 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true, margin: "-60px" }}
//             transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
//           >
//             <PhaseBand numeral="02" label="Phase 2" name="Client-facing" steps={outcome} dark={true} />
//           </motion.div>
//         </div>

//         {/* ── Guarantees strip ─────────────────────────────────────────── */}
//         <motion.div
//           initial={{ opacity: 0, y: 16 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
//           className="mt-8 rounded-[16px] px-6 py-6 sm:px-9 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-6"
//           style={{ border: "1px solid rgba(13,42,86,0.1)" }}
//         >
//           <div className="flex items-center gap-4">
//             <div>
//               <p className="font-black text-[22px] leading-none" style={{ color: BRAND.navy, fontFamily: "'Playfair Display', Georgia, serif" }}>
//                 7–14 days
//               </p>
//               <p className="text-[12.5px] text-gray-400 mt-1">Average time from first brief to signed offer</p>
//             </div>
//           </div>

//           <div className="hidden md:block w-px h-10 bg-gray-100" />

//           <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
//             {GUARANTEES.map(({ icon: Icon, text }) => (
//               <div key={text} className="flex items-center gap-2">
//                 <Icon size={14} strokeWidth={2} style={{ color: BRAND.royal }} className="flex-shrink-0" />
//                 <span className="text-[12.5px] text-gray-600 whitespace-nowrap">{text}</span>
//               </div>
//             ))}
//           </div>

//           <div className="hidden md:block w-px h-10 bg-gray-100" />

//           <motion.button
//             whileHover={{ y: -1 }}
//             whileTap={{ scale: 0.98 }}
//             onClick={() => navigate("/contact")}
//             className="group flex items-center justify-center gap-2 text-[13px] font-bold px-6 py-3 rounded-[10px] transition-colors duration-200 w-full sm:w-auto flex-shrink-0"
//             style={{ background: BRAND.navy, color: "#fff" }}
//           >
//             Start hiring
//             <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
//           </motion.button>
//         </motion.div>
//       </Container>
//     </section>
//   );
// }

import { motion } from "framer-motion";
import {
  ClipboardList, Search, UserCheck,
  MessageSquare, CheckSquare, HeartHandshake,
  ArrowRight, Clock, BadgeCheck, UserCog,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { useNavigate } from "react-router-dom";

/* ─── Brand palette ─── */
const BRAND = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  gold: "#d1a125",
};

const STEPS = [
  { code: "01", phase: "groundwork", icon: ClipboardList,  title: "Requirement Analysis", description: "In-depth consultation to understand job roles, skills, culture fit, and timelines." },
  { code: "02", phase: "groundwork", icon: Search,         title: "Candidate Sourcing",   description: "Leveraging our database and active global networks to identify best-matched candidates." },
  { code: "03", phase: "groundwork", icon: UserCheck,      title: "Screening & Vetting",  description: "Rigorous background checks, skills assessments, and reference verification for every shortlist." },
  { code: "04", phase: "outcome",    icon: MessageSquare,  title: "Structured Interviews", description: "We coordinate and facilitate structured interview rounds between clients and top candidates." },
  { code: "05", phase: "outcome",    icon: CheckSquare,    title: "Placement",            description: "Seamless onboarding including documentation, visa processing, and relocation assistance." },
  { code: "06", phase: "outcome",    icon: HeartHandshake, title: "Follow-Up",            description: "Post-placement monitoring to ensure long-term success for both employers and employees." },
];

const GUARANTEES = [
  { icon: Clock, text: "7–14 day avg. time-to-fill" },
  { icon: BadgeCheck, text: "Replacement guarantee" },
  { icon: UserCog, text: "Dedicated account manager" },
];

// ─── Step item component ───
function StepItem({ step, dark, index }) {
  const Icon = step.icon;
  const accent = dark ? BRAND.gold : BRAND.navy;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 min-w-0"
    >
      <div className="flex items-center gap-2.5 mb-2 sm:mb-3">
        <Icon size={17} strokeWidth={1.8} style={{ color: accent }} className="flex-shrink-0" />
        <span
          className="text-[10px] sm:text-[11px] font-bold tracking-wider"
          style={{ color: dark ? "rgba(255,255,255,0.4)" : "rgba(13,42,86,0.4)" }}
        >
          {step.code}
        </span>
      </div>
      <h3
        className={`font-bold text-sm sm:text-[15.5px] mb-1 sm:mb-1.5 leading-snug ${
          dark ? "text-white" : "text-gray-900"
        }`}
      >
        {step.title}
      </h3>
      <p
        className={`text-xs sm:text-[13px] leading-relaxed ${
          dark ? "text-white/60" : "text-gray-500"
        }`}
      >
        {step.description}
      </p>
    </motion.div>
  );
}

// ─── Phase band component ───
function PhaseBand({ numeral, label, name, steps, dark }) {
  return (
    <div
      className="rounded-2xl sm:rounded-[22px] p-5 sm:p-8 lg:p-10"
      style={{ background: dark ? BRAND.navyDark : "rgba(13,42,86,0.035)" }}
    >
      <div className="flex flex-col lg:flex-row lg:items-start gap-5 sm:gap-6 lg:gap-10">
        {/* Phase marker */}
        <div className="flex lg:flex-col items-center lg:items-start gap-3 lg:gap-1 lg:w-[150px] flex-shrink-0 pb-3 lg:pb-0 border-b lg:border-b-0 border-current/10">
          <span
            className="font-black leading-none text-3xl sm:text-4xl lg:text-[48px]"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              color: dark ? BRAND.gold : BRAND.navy,
              opacity: dark ? 0.95 : 0.85,
            }}
          >
            {numeral}
          </span>
          <div>
            <p
              className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-widest ${
                dark ? "text-white/45" : "text-gray-400"
              }`}
            >
              {label}
            </p>
            <p
              className={`text-xs sm:text-[14px] font-bold ${
                dark ? "text-white" : "text-gray-900"
              }`}
            >
              {name}
            </p>
          </div>
        </div>

        {/* Steps Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-6 pt-1">
          {steps.map((step, i) => (
            <StepItem key={step.code} step={step} dark={dark} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main Section ───
export default function RecruitmentProcessSection() {
  const navigate = useNavigate();
  const groundwork = STEPS.filter((s) => s.phase === "groundwork");
  const outcome = STEPS.filter((s) => s.phase === "outcome");

  return (
    <section className="relative py-12 sm:py-20 lg:py-28 bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&display=swap');
      `}</style>

      <Container className="relative z-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          tag="How We Work"
          title={
            <>
              Two phases, <span style={{ color: BRAND.royal }}>one process</span>
            </>
          }
          subtitle="From the first consultation to the follow-up call, every hire moves through the same six steps."
        />

        <div className="mt-8 sm:mt-14 flex flex-col gap-4 sm:gap-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <PhaseBand
              numeral="01"
              label="Phase 1"
              name="Groundwork"
              steps={groundwork}
              dark={false}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <PhaseBand
              numeral="02"
              label="Phase 2"
              name="Client-facing"
              steps={outcome}
              dark={true}
            />
          </motion.div>
        </div>

        {/* Guarantees Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 sm:mt-8 rounded-2xl sm:rounded-[18px] p-5 sm:px-8 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-5 sm:gap-6"
          style={{ border: "1px solid rgba(13,42,86,0.12)" }}
        >
          <div className="flex items-center gap-4 text-center md:text-left">
            <div>
              <p
                className="font-black text-xl sm:text-[22px] leading-none"
                style={{
                  color: BRAND.navy,
                  fontFamily: "'Playfair Display', Georgia, serif",
                }}
              >
                7–14 days
              </p>
              <p className="text-xs sm:text-[12.5px] text-gray-500 mt-1">
                Average time from first brief to signed offer
              </p>
            </div>
          </div>

          <div className="hidden md:block w-px h-10 bg-gray-200" />

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2.5">
            {GUARANTEES.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2">
                <Icon
                  size={14}
                  strokeWidth={2}
                  style={{ color: BRAND.royal }}
                  className="flex-shrink-0"
                />
                <span className="text-xs sm:text-[12.5px] text-gray-700 font-medium whitespace-nowrap">
                  {text}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden md:block w-px h-10 bg-gray-200" />

          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/contact")}
            className="group flex items-center justify-center gap-2 text-xs sm:text-[13px] font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-colors duration-200 w-full md:w-auto flex-shrink-0"
            style={{ background: BRAND.navy, color: "#fff" }}
          >
            Start hiring
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </motion.button>
        </motion.div>
      </Container>
    </section>
  );
}