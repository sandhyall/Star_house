import { motion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Container from "../ui/Container";

const STATS = [
  { value: "300+", label: "Companies served" },
  { value: "98%",  label: "Satisfaction rate" },
  { value: "24h",  label: "Response time" },
];

const STEPS = [
  { title: "Consult",              body: "Tell us the roles, headcount, and timeline." },
  { title: "Source & screen",      body: "We shortlist pre-vetted candidates from our network." },
  { title: "Compliance & visas",   body: "Paperwork, permits, and Ministry approvals, handled." },
  { title: "Deploy",               body: "Your team arrives in Kuwait, ready to work." },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function CTASection() {
  const navigate = useNavigate();

  return (
    <section className="py-24 overflow-hidden">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[32px] overflow-hidden"
          style={{ background: "#0b2454" }}
        >
          {/* quiet gold wash, single source, no competing orbs */}
          <div
            className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[90px]"
            style={{ background: "radial-gradient(circle, rgba(201,162,39,0.16) 0%, transparent 70%)" }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }}
          />

          <div className="relative z-10 grid lg:grid-cols-[1.05fr_0.95fr]">

            {/* ── Left: the ask ── */}
            <div className="px-6 py-16 sm:px-10 md:px-14 md:py-20 flex flex-col justify-center">
              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
              >
                <motion.div
                  variants={fadeUp}
                  className="inline-flex items-center gap-2 mb-7 rounded-full px-4 py-[7px] border text-[11px] font-bold uppercase tracking-widest"
                  style={{ borderColor: "rgba(255,255,255,0.25)", color: "rgba(255,255,255,0.85)" }}
                >
                  <span className="w-[6px] h-[6px] rounded-full flex-shrink-0" style={{ background: "#c9a227" }} />
                  Now accepting new partners
                </motion.div>

                <motion.h2
                  variants={fadeUp}
                  className="text-[clamp(30px,4.2vw,50px)] font-black text-white leading-[1.12] mb-5 tracking-tight max-w-[15ch]"
                >
                  Your next hire is already in our pipeline
                </motion.h2>

                <motion.p
                  variants={fadeUp}
                  className="text-white/55 text-[15.5px] leading-[1.75] mb-9 max-w-md"
                >
                  Join 300+ companies who source their workforce through us. Tell us what you
                  need — we'll have candidates in front of you this week.
                </motion.p>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-4 mb-10">
                  <motion.button
                    onClick={() => navigate("/contact")}
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="group relative bg-white text-[#0b2454] font-bold text-[14.5px] px-7 py-[15px] rounded-2xl flex items-center gap-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.25)] transition-shadow duration-300"
                  >
                    Hire Talent Now
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="group bg-white/8 backdrop-blur-sm text-white font-bold text-[14.5px] px-7 py-[15px] rounded-2xl border border-white/14 flex items-center gap-2.5 hover:bg-white/14 hover:border-white/22 transition-all duration-300"
                  >
                    <Calendar size={16} />
                    Schedule Consultation
                  </motion.button>
                </motion.div>

                <motion.div variants={fadeUp} className="flex flex-wrap gap-x-8 gap-y-3">
                  {STATS.map(({ value, label }) => (
                    <div key={label} className="flex items-baseline gap-2">
                      <span className="text-[20px] font-black text-white leading-none">{value}</span>
                      <span className="text-white/40 text-[12px]">{label}</span>
                    </div>
                  ))}
                </motion.div>
              </motion.div>
            </div>

            {/* ── Right: how deployment actually happens ── */}
            <div
              className="px-6 py-14 sm:px-10 md:px-12 md:py-20 border-t lg:border-t-0 lg:border-l"
              style={{ borderColor: "rgba(255,255,255,0.09)" }}
            >
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-[11px] font-bold uppercase tracking-widest text-white/40 mb-8"
              >
                From consult to arrival
              </motion.p>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="relative"
              >
                {/* connecting rail */}
                <div className="absolute left-[15px] top-2 bottom-2 w-px bg-white/12" />

                {STEPS.map((step, i) => (
                  <motion.div key={step.title} variants={fadeUp} className="relative flex gap-5 pb-8 last:pb-0">
                    <div
                      className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-[12px] font-bold"
                      style={{
                        background: i === STEPS.length - 1 ? "#c9a227" : "rgba(255,255,255,0.08)",
                        color: i === STEPS.length - 1 ? "#0b2454" : "rgba(255,255,255,0.7)",
                        border: i === STEPS.length - 1 ? "none" : "1px solid rgba(255,255,255,0.14)",
                      }}
                    >
                      {i + 1}
                    </div>
                    <div className="pt-0.5">
                      <p className="text-[14px] font-bold text-white mb-1">{step.title}</p>
                      <p className="text-[12.5px] leading-relaxed text-white/45 max-w-[38ch]">{step.body}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="flex items-center gap-2.5 mt-2 pl-[52px]"
              >
                <CheckCircle2 size={14} className="text-[#c9a227] flex-shrink-0" />
                <span className="text-white/50 text-[12.5px]">Typically 25–30 days, start to finish</span>
              </motion.div>
            </div>
          </div>

          <div className="absolute bottom-0 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#c9a227]/40 to-transparent" />
        </motion.div>
      </Container>
    </section>
  );
}