import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { useEffect, useRef } from "react";
import {
  Users,
  Building2,
  Globe2,
  Award,
  TrendingUp,
  Briefcase,
  MapPin,
  Clock,
} from "lucide-react";

/* ─── Brand palette ─── */
const BRAND = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  royalLight: "#3766b8",
  gold: "#d1a125",
};

const stats = [
  {
    value: 20000,
    suffix: "+",
    label: "Candidates Placed",
    description:
      "Skilled workers, professionals & executives successfully deployed worldwide",
    icon: Users,
  },
  {
    value: 500,
    suffix: "+",
    label: "Corporate Clients",
    description:
      "Leading companies across hospitality, construction, oil & gas and more",
    icon: Building2,
  },
  {
    value: 28,
    suffix: "+",
    label: "Countries Covered",
    description:
      "Active placement network spanning the Middle East, Asia, Europe & beyond",
    icon: Globe2,
  },
  {
    value: 7,
    suffix: "+ yrs",
    label: "Years of Excellence",
    description: "Years of manpower expertise and industry relationships",
    icon: Award,
  },
  {
    value: 40,
    suffix: "+",
    label: "Industries Served",
    description:
      "From healthcare and IT to construction, logistics and finance",
    icon: Briefcase,
  },
  {
    value: 98,
    suffix: "%",
    label: "Client Retention",
    description:
      "Nearly all clients return — a testament to our quality and reliability",
    icon: TrendingUp,
  },
  {
    value: 15,
    suffix: " days",
    label: "Avg. Placement Time",
    description:
      "Fast turnaround from requirement to deployment without compromising quality",
    icon: Clock,
  },
  {
    value: 30,
    suffix: "+",
    label: "Destination Countries",
    description:
      "Overseas postings across the GCC, Southeast Asia, Europe and beyond",
    icon: MapPin,
  },
];

function CountUp({ value, suffix, inView }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const displayRef = useRef(null);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
    });
    return controls.stop;
  }, [inView, value, count]);

  useEffect(() => {
    return rounded.on("change", (v) => {
      if (displayRef.current) {
        displayRef.current.textContent = v.toLocaleString() + suffix;
      }
    });
  }, [rounded, suffix]);

  return (
    <span
      ref={displayRef}
      className="tabular-nums font-black leading-none break-all text-2xl sm:text-3xl lg:text-[40px]"
      style={{
        color: BRAND.navy,
        fontFamily: "'Playfair Display', Georgia, serif",
      }}
    >
      0{suffix}
    </span>
  );
}

function StatRow({ stat, index, inView }) {
  const Icon = stat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        delay: index * 0.04,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex flex-col gap-3 sm:gap-4 p-5 sm:p-6 lg:p-7 h-full"
    >
      <div className="flex items-center gap-3">
        <Icon size={18} color={BRAND.navy} strokeWidth={1.6} className="flex-shrink-0" />
        <CountUp value={stat.value} suffix={stat.suffix} inView={inView} />
      </div>

      <div>
        <h3
          className="font-bold text-sm sm:text-[15px] mb-1 sm:mb-1.5"
          style={{ color: "#1e293b" }}
        >
          {stat.label}
        </h3>
        <p
          className="text-xs sm:text-[13px] leading-relaxed"
          style={{ color: "#7c8798" }}
        >
          {stat.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-12 sm:py-20 lg:py-24 bg-white">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: BRAND.gold, opacity: 0.4 }}
      />

      <div className="max-w-[1180px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-[620px] mb-10 sm:mb-16">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-[12.5px] font-semibold mb-2 sm:mb-3"
            style={{ color: BRAND.royal }}
          >
            Our impact in numbers
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-black text-gray-900 leading-tight tracking-tight mb-3 sm:mb-4 text-2xl sm:text-3xl lg:text-[40px]"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
            }}
          >
            A track record of placing the right talent
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.5 }}
            className="text-xs sm:text-[14.5px] leading-relaxed"
            style={{ color: "#64748b" }}
          >
            From frontline workers to C-suite leaders — our numbers reflect
            the trust of hundreds of global companies and thousands of
            careers built through Star House Recruitment Company.
          </motion.p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-navy/10">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`
                border-b border-navy/10
                ${(i + 1) % 2 !== 0 ? "sm:border-r" : "sm:border-r-0"} 
                ${(i + 1) % 4 !== 0 ? "lg:border-r" : "lg:border-r-0"}
              `}
            >
              <StatRow stat={stat} index={i} inView={inView} />
            </div>
          ))}
        </div>

        {/* Bottom Banner CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-16 rounded-2xl sm:rounded-[18px] p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6"
          style={{ background: BRAND.navyDark }}
        >
          <div className="text-center sm:text-left">
            <p
              className="font-black text-white leading-tight mb-1 text-lg sm:text-xl lg:text-2xl"
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
              }}
            >
              Ready to scale your workforce?
            </p>
            <p
              className="text-xs sm:text-[13.5px]"
              style={{ color: "rgba(255,255,255,0.65)" }}
            >
              Tell us your hiring needs — we'll find the right manpower, fast.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto flex-shrink-0">
            <motion.a
              href="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs sm:text-[13.5px] font-bold px-5 sm:px-6 py-3 rounded-xl text-white border transition-all duration-200"
              style={{
                borderColor: "rgba(255,255,255,0.25)",
                background: "transparent",
              }}
              whileHover={{ background: "rgba(255,255,255,0.08)" }}
              whileTap={{ scale: 0.97 }}
            >
              Get a Free Quote
            </motion.a>
            <motion.a
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs sm:text-[13.5px] font-bold px-5 sm:px-6 py-3 rounded-xl transition-all duration-200"
              style={{ background: BRAND.gold, color: BRAND.navyDark }}
              whileHover={{ filter: "brightness(1.08)" }}
              whileTap={{ scale: 0.97 }}
            >
              Our Services
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}