import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { Star } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function TestimonialsSection({ testimonials = [] }) {
  const [active, setActive] = useState(0);

  const advance = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(advance, 7000);
    return () => clearInterval(timer);
  }, [advance, testimonials.length, active]);

  if (!testimonials || testimonials.length === 0) return null;

  const featured = testimonials[active];

  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          tag="Testimonials"
          title="What Our Partners Say"
          subtitle="Real feedback from enterprise corporations and international workforces placed through Star House's network."
        />

        <div className="mt-14 max-w-6xl mx-auto grid lg:grid-cols-[1.15fr_0.85fr] gap-0 rounded-[28px] overflow-hidden border border-[#0f1e3c]/8">

          {/* ── Featured quote panel ── */}
          <div className="relative px-8 py-12 sm:px-12 sm:py-14 flex flex-col justify-between min-h-[380px]" style={{ background: "#0b2454" }}>
            <div
              className="pointer-events-none absolute -top-20 -left-20 w-[280px] h-[280px] rounded-full blur-[80px]"
              style={{ background: "radial-gradient(circle, rgba(201,162,39,0.18) 0%, transparent 70%)" }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10"
              >
                <span
                  className="block text-[70px] leading-none font-black mb-2"
                  style={{ color: "#c9a227", fontFamily: "'Playfair Display', Georgia, serif" }}
                  aria-hidden
                >
                  "
                </span>

                <p className="text-white text-[18px] sm:text-[20px] leading-[1.6] font-medium mb-10 max-w-[46ch]">
                  {featured.review}
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-[15px]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {featured.name ? featured.name.charAt(0) : "A"}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-white text-[14.5px] truncate">{featured.name}</h4>
                    <p className="text-[12px] truncate" style={{ color: "#c9a227" }}>
                      {featured.designation}{featured.company ? ` · ${featured.company}` : ""}
                    </p>
                  </div>
                  <div className="flex gap-[3px] ml-auto flex-shrink-0">
                    {Array.from({ length: featured.rating || 5 }).map((_, i) => (
                      <Star key={i} size={12} className="fill-[#c9a227] text-[#c9a227]" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Directory rail: pick any voice ── */}
          <div className="bg-[#f8f6f0] flex flex-col">
            {testimonials.map((t, i) => {
              const isActive = i === active;
              return (
                <button
                  key={t.id || `${t.name}-${i}`}
                  onClick={() => setActive(i)}
                  className="text-left flex items-center gap-4 px-6 sm:px-8 py-5 border-b border-[#0f1e3c]/6 last:border-b-0 transition-colors duration-200"
                  style={{ background: isActive ? "rgba(21,72,149,0.05)" : "transparent" }}
                >
                  <span
                    className="w-[3px] self-stretch rounded-full flex-shrink-0 transition-colors duration-200"
                    style={{ background: isActive ? "#c9a227" : "transparent" }}
                  />
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#154895] to-[#0d3270] flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-[12px]" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {t.name ? t.name.charAt(0) : "A"}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className={`text-[13.5px] font-bold truncate transition-colors duration-200 ${isActive ? "text-[#154895]" : "text-[#0f1e3c]"}`}>
                      {t.name}
                    </p>
                    <p className="text-[11.5px] text-[#8a96ad] truncate">{t.company || t.designation}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}