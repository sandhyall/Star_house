import { useState, useEffect, useRef } from "react";
import {
  Zap, Globe, ShieldCheck, Trophy, Headphones, Scale
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";

const FEATURES = [
  {
    Icon: Zap,
    title: "Fast Hiring",
    description: "Average time-to-fill of 7–14 days. Our streamlined process eliminates bottlenecks and delivers results quickly.",
  },
  {
    Icon: Globe,
    title: "Global Reach",
    description: "Operations across 28+ countries with local expertise and international standards for seamless cross-border hiring.",
  },
  {
    Icon: ShieldCheck,
    title: "Verified Talent",
    description: "Every candidate undergoes rigorous background checks, skills testing, and reference verification before placement.",
  },
  {
    Icon: Trophy,
    title: "Industry Expertise",
    description: "15+ years of deep sector knowledge across construction, healthcare, hospitality, IT, and more.",
  },
  {
    Icon: Headphones,
    title: "Dedicated Support",
    description: "Your personal account manager is available throughout the entire recruitment journey — no handoffs, ever.",
  },
  {
    Icon: Scale,
    title: "Compliance Focus",
    description: "Full adherence to labor laws, visa regulations, and international employment standards in every country we operate.",
  },
];

/* ── Animated counter hook ── */
function useCountUp(target, duration = 1400, suffix = "") {
  const [value, setValue] = useState("0" + suffix);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const step = 16;
          const steps = Math.ceil(duration / step);
          let current = 0;
          const timer = setInterval(() => {
            current++;
            const v = Math.round((current / steps) * target);
            setValue(v + suffix);
            if (current >= steps) { setValue(target + suffix); clearInterval(timer); }
          }, step);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, suffix]);

  return { ref, value };
}

/* ── Fade-up on scroll hook ── */
function useFadeUp() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

/* ── Feature row (ledger style, not a card grid) ── */
function FeatureRow({ Icon, title, description, index }) {
  const { ref, visible } = useFadeUp();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      className="wcu-row"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderTop: index === 0 ? "1px solid #E7E9F0" : "none",
        borderBottom: "1px solid #E7E9F0",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
        transitionDelay: visible ? `${index * 60}ms` : "0ms",
      }}
    >
      <span className="wcu-num">{String(index + 1).padStart(2, "0")}</span>

      <div className="wcu-body">
        <div
          className="wcu-icon"
          style={{
            background: hovered ? "#154895" : "rgba(21,72,149,0.07)",
          }}
        >
          <Icon className="wcu-icon-svg" color={hovered ? "#fff" : "#154895"} strokeWidth={1.8} />
        </div>

        <div style={{ minWidth: 0 }}>
          <p className="wcu-title">{title}</p>
          <p className="wcu-desc">{description}</p>
        </div>
      </div>
    </div>
  );
}

/* ── Main section ── */
export default function WhyChooseUsSection() {
  const { ref: statRef, value: retentionVal } = useCountUp(98, 1400, "%");

  return (
    <section className="wcu-section">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Playfair+Display:wght@700&display=swap');

        /* ---------- Base (mobile) ---------- */
        .wcu-section {
          padding: 3.5rem 1.25rem;
          background: #fff;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .wcu-wrap { max-width: 1040px; margin: 0 auto; }
        .wcu-head { max-width: 640px; margin: 0 auto; text-align: center; }

        .wcu-ribbon {
          background: #0b2454;
          border-radius: 20px;
          margin-top: 2.5rem;
          margin-bottom: 3rem;
          position: relative;
          overflow: hidden;
        }
        .wcu-glow {
          position: absolute; top: -50px; right: -50px;
          width: 180px; height: 180px;
          background: radial-gradient(circle, rgba(201,162,39,0.16) 0%, transparent 70%);
          pointer-events: none;
        }
        .wcu-stats {
          display: grid; grid-template-columns: 1fr;
          position: relative; z-index: 1;
        }
        .wcu-stat { padding: 1.5rem 1.5rem; border-bottom: 1px solid rgba(255,255,255,.1); }
        .wcu-stat:last-child { border-bottom: none; }
        .wcu-stat-val {
          font-size: 2.5rem; font-weight: 800; line-height: 1; color: #fff;
          font-family: 'Playfair Display', Georgia, serif;
        }
        .wcu-stat-val.gold { color: #c9a227; }
        .wcu-stat-val small { font-size: 1.3rem; color: rgba(255,255,255,.45); }
        .wcu-stat-label {
          font-size: 12.5px; color: rgba(255,255,255,.55);
          font-weight: 600; margin-top: 8px;
        }

        .wcu-row {
          display: grid;
          grid-template-columns: 32px 1fr;
          gap: 12px;
          align-items: start;
          padding: 1.25rem 0;
        }
        .wcu-num {
          font-family: 'Playfair Display', Georgia, serif;
          font-weight: 700; font-size: 14px; color: #c9a227;
          padding-top: 10px;
        }
        .wcu-body {
          display: grid;
          grid-template-columns: 44px 1fr;
          gap: 14px;
          align-items: start;
        }
        .wcu-icon {
          width: 44px; height: 44px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transition: background 0.3s ease;
        }
        .wcu-icon-svg { width: 19px; height: 19px; }
        .wcu-title { font-size: 15px; font-weight: 700; color: #0F1E3C; margin: 0 0 5px; }
        .wcu-desc  { font-size: 13.5px; color: #64748B; line-height: 1.65; max-width: 56ch; margin: 0; }

        /* ---------- Tablet ---------- */
        @media (min-width: 641px) {
          .wcu-section { padding: 4.5rem 1.5rem; }
          .wcu-stats { grid-template-columns: repeat(3, 1fr); }
          .wcu-stat { padding: 2rem 1.75rem; border-bottom: none; border-right: 1px solid rgba(255,255,255,.1); }
          .wcu-stat:last-child { border-right: none; }
          .wcu-row { grid-template-columns: 44px 1fr; gap: 20px; padding: 1.5rem 0; }
          .wcu-body { grid-template-columns: 48px 1fr; gap: 16px; }
        }

        /* ---------- Laptop (1024px+) ---------- */
        @media (min-width: 1024px) {
          .wcu-section { padding: 5.5rem 2.5rem; }
          .wcu-wrap { max-width: 1100px; }
          .wcu-head { max-width: 720px; }
          .wcu-ribbon { margin-top: 3rem; margin-bottom: 4rem; border-radius: 22px; }
          .wcu-glow { width: 220px; height: 220px; }
          .wcu-stat { padding: 2.5rem 2.5rem; }
          .wcu-stat-val { font-size: 3.25rem; }
          .wcu-stat-val small { font-size: 1.6rem; }
          .wcu-stat-label { font-size: 14px; margin-top: 10px; }

          .wcu-row { grid-template-columns: 56px 1fr; gap: 24px; padding: 1.85rem 0; }
          .wcu-num { font-size: 16px; padding-top: 12px; }
          .wcu-body { grid-template-columns: 52px 1fr; gap: 22px; }
          .wcu-icon { width: 52px; height: 52px; border-radius: 14px; }
          .wcu-icon-svg { width: 22px; height: 22px; }
          .wcu-title { font-size: 17.5px; margin-bottom: 7px; }
          .wcu-desc  { font-size: 15px; max-width: 64ch; }
        }

        /* ---------- Large laptop / desktop (1280px+) ---------- */
        @media (min-width: 1280px) {
          .wcu-section { padding: 6.5rem 3rem; }
          .wcu-wrap { max-width: 1200px; }
          .wcu-head { max-width: 780px; }
          .wcu-ribbon { margin-top: 3.5rem; margin-bottom: 4.5rem; }
          .wcu-stat { padding: 3rem 3rem; }
          .wcu-stat-val { font-size: 3.75rem; }
          .wcu-stat-val small { font-size: 1.8rem; }
          .wcu-stat-label { font-size: 15px; }

          .wcu-row { grid-template-columns: 64px 1fr; gap: 28px; padding: 2.1rem 0; }
          .wcu-num { font-size: 18px; padding-top: 14px; }
          .wcu-body { grid-template-columns: 58px 1fr; gap: 26px; }
          .wcu-icon { width: 58px; height: 58px; border-radius: 16px; }
          .wcu-icon-svg { width: 25px; height: 25px; }
          .wcu-title { font-size: 19.5px; margin-bottom: 8px; }
          .wcu-desc  { font-size: 16.5px; max-width: 70ch; }
        }
      `}</style>

      <div className="wcu-wrap">

        {/* ── Centered heading ── */}
        <div className="wcu-head">
          <SectionHeading
            tag="Why Choose Us"
            title={<>The recruitment partner you've been looking for</>}
            subtitle="We don't just fill positions — we build long-term workforce partnerships. Our approach combines technology, expertise, and a human touch that the biggest platforms can't replicate."
          />
        </div>

        {/* ── Navy stat ribbon ── */}
        <div ref={statRef} className="wcu-ribbon">
          <div className="wcu-glow" />

          <div className="wcu-stats">
            <div className="wcu-stat">
              <div className="wcu-stat-val">{retentionVal}</div>
              <div className="wcu-stat-label">Client retention rate</div>
            </div>
            <div className="wcu-stat">
              <div className="wcu-stat-val">
                4.9<small>/5.0</small>
              </div>
              <div className="wcu-stat-label">Average client rating</div>
            </div>
            <div className="wcu-stat">
              <div className="wcu-stat-val gold">48h</div>
              <div className="wcu-stat-label">To first candidates</div>
            </div>
          </div>
        </div>

        {/* ── Feature ledger ── */}
        <div>
          {FEATURES.map((feat, i) => (
            <FeatureRow key={feat.title} {...feat} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}