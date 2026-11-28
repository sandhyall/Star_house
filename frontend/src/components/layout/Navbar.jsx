import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  Phone,
  Globe,
  Briefcase,
  Users,
  ShieldCheck,
  ArrowRight,
  FileText,
  Clock3,
  Search,
  UserCheck,
  Info,
  Building2,
  UserCircle2,
} from "lucide-react";
import logo from "../../assets/logo1.jpeg";

// ── Nav link definitions ─────────────────────────────────────────
const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "#services",
    children: [
      {
        label: "Domestic Recruitment",
        href: "/services#domestic",
        icon: Briefcase,
        desc: "Qatar local talent acquisition",
      },
      {
        label: "Overseas Recruitment",
        href: "/services#overseas",
        icon: Globe,
        desc: "From 28+ approved source nations",
      },
      {
        label: "Local Staffing",
        href: "/services#staffing",
        icon: UserCheck,
        desc: "Flexible workforce solutions",
      },
      {
        label: "Mass Recruitment",
        href: "/services/#mass",
        icon: Users,
        desc: "Large-scale corporate campaigns",
      },
      {
        label: "Executive Search",
        href: "/services#executive",
        icon: Search,
        desc: "Leadership and C-level hiring",
      },
      {
        label: "Temp Staffing",
        href: "/services#temp",
        icon: Clock3,
        desc: "Short-term and project-based staffing",
      },
    ],
  },
  
  {
    label: "Company",
    href: "/about",
    children: [
      {
        label: "About Us",
        href: "/about",
        icon: Info,
        desc: "Our story, mission and values",
      },
      {
        label: "Industries",
        href: "/industries",
        icon: Building2,
        desc: "Sectors we specialise in",
      },
      {
        label: "Our Clients",
        href: "/clients",
        icon: UserCircle2,
        desc: "Trusted by 300+ organisations",
      },
      //  { label: "Global Network", 
      //   href: "/networks", 
      //   icon: Globe,
      //  desc: "Delivering impact globally"
      // },
    ],
  },
  {label:"Mass Recruitment Campaign",
    href:"/services/mass"
  },
   { label: "Global Network", 
        href: "/networks"},
   { label: "Jobs", href: "/jobs" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const stats = [
  { num: "20K+", label: "Deployed" },
  { num: "300+", label: "Clients" },
  { num: "28+",  label: "Countries" },
];

// ── Hard-navigate helper (forces full reload + hash scroll) ──────
function hardNavigate(url) {
  const target = new URL(url, window.location.origin);
  const isSamePath = target.pathname === window.location.pathname;

  if (isSamePath && target.hash) {
    sessionStorage.setItem("__scrollToHash", target.hash);
    window.location.href = url;
    window.location.reload();
  } else {
    window.location.href = url;
  }
}

// ── Component ────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled]             = useState(false);
  const [mobileOpen, setMobileOpen]         = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  // Track which mobile accordion is open by label (supports multiple dropdowns)
  const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);
  const [pageLoading, setPageLoading]       = useState(false);

  const certBarRef      = useRef(null);
  const navbarRef       = useRef(null);
  const dropdownTimeout = useRef(null);

  const [certBarHeight, setCertBarHeight] = useState(0);
  const [navbarHeight,  setNavbarHeight]  = useState(0);

  // ── Scroll progress bar ────────────────────────────────────────
  // useScroll tracks how far the user has scrolled the page (0 → 1).
  // useTransform maps that 0–1 range to a CSS scaleX value (0 → 1)
  // which we apply to a fixed-width bar at the bottom of the navbar.
  const { scrollYProgress, scrollY } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // ── Scrolled shadow state ──────────────────────────────────────
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  // ── Active page detection ──────────────────────────────────────
  const getActivePage = () => {
    const path = window.location.pathname;
    const matched = navLinks.find((link) => {
      if (link.href === "/") return path === "/";
      return path.startsWith(link.href) && link.href !== "#services";
    });
    return matched?.label ?? "";
  };
  const [activePage, setActivePage] = useState(getActivePage);

  // ── Restore hash scroll after same-path reload ─────────────────
  useEffect(() => {
    const hash = sessionStorage.getItem("__scrollToHash");
    if (hash) {
      sessionStorage.removeItem("__scrollToHash");
      const id = hash.replace("#", "");
      const attempt = (retries = 8) => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (retries > 0) {
          setTimeout(() => attempt(retries - 1), 120);
        }
      };
      setTimeout(() => attempt(), 200);
    }
  }, []);

  // ── Measure cert-bar + navbar height for mobile panel offset ──
  useEffect(() => {
    const measure = () => {
      if (certBarRef.current) setCertBarHeight(certBarRef.current.offsetHeight);
      if (navbarRef.current)  setNavbarHeight(navbarRef.current.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (certBarRef.current) ro.observe(certBarRef.current);
    if (navbarRef.current)  ro.observe(navbarRef.current);
    return () => ro.disconnect();
  }, []);

  // ── Active page on browser back/forward ───────────────────────
  useEffect(() => {
    const onPop = () => setActivePage(getActivePage());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // ── Close mobile menu on desktop resize ───────────────────────
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // ── Lock body scroll while mobile menu is open ────────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // ── Desktop dropdown hover helpers ────────────────────────────
  const handleMouseEnter = (label) => {
    clearTimeout(dropdownTimeout.current);
    setActiveDropdown(label);
  };
  const handleMouseLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  // ── Navigate with a brief loader flash ────────────────────────
  const navigateWithLoader = (url) => {
    setPageLoading(true);
    setTimeout(() => hardNavigate(url), 300);
  };

  // ── Toggle a mobile accordion (close if same, open if different)
  const toggleMobileDropdown = (label) => {
    setMobileOpenDropdown((prev) => (prev === label ? null : label));
  };

  const totalHeaderHeight = certBarHeight + navbarHeight;

  return (
    <>
      {/* Spacer so page content starts below the fixed header */}
      <div style={{ height: totalHeaderHeight }} aria-hidden="true" />

      <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">

        {/* ── Certification bar ─────────────────────────────────── */}
        <div ref={certBarRef} className="bg-white border-b border-gray-100 flex-shrink-0">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="flex flex-col sm:flex-row items-center justify-between py-[6px] sm:py-[7px] gap-y-[2px]">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-[12px] font-semibold text-brand-primary">
                <span className="flex items-center gap-1">
                  <span className="text-brand-primary font-bold">✓</span>
                  Licensed by Ministry of Labor Kuwait Government MOL: شركة ستار هاوس لاستقدام العماله الاهليه
                </span>
                <span className="hidden xs:flex items-center gap-1">
                  <span className="text-brand-primary font-bold">✓</span>
                  ISO 9000 Certified
                </span>
              </div>
              <div className="hidden md:flex items-center text-[11px] sm:text-[12px] font-semibold text-brand-primary">
                Kuwait · Nepal · International Recruitment
              </div>
            </div>
          </div>
        </div>

        {/* ── Main navbar ───────────────────────────────────────── */}
        <motion.header
          ref={navbarRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`flex-shrink-0 transition-all duration-500 relative ${
            scrolled
              ? "bg-white/96 backdrop-blur-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
              : "bg-white/95 backdrop-blur-md"
          }`}
        >
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="flex items-center justify-between h-[60px] sm:h-[68px] lg:h-[72px] gap-2 md:gap-4">

              {/* Logo */}
              <a href="/" className="flex items-center flex-shrink-0">
                <img
                  src={logo}
                  alt="Star House Manpower Supply Logo"
                  className="h-8 sm:h-10 md:h-11 lg:h-12 xl:h-14 w-auto object-contain transition-all duration-300"
                />
              </a>

              {/* License badge — desktop only */}
              <div className="hidden xl:flex items-center gap-[6px] bg-[#eef4ff] border border-[rgba(21,72,149,0.15)] rounded-full px-3 py-[5px] flex-shrink-0">
                <span className="relative flex h-[7px] w-[7px]">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-[7px] w-[7px] bg-green-500" />
                </span>
                <span className="text-[11px] font-semibold text-[#154895] tracking-wide whitespace-nowrap">
                  License No: 618
                </span>
              </div>

              {/* ── Desktop nav ─────────────────────────────────── */}
              <nav className="hidden lg:flex items-center lg:gap-0 xl:gap-1">
                {navLinks.map((link) => (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => link.children && handleMouseEnter(link.label)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <a
                      href={link.href}
                      onClick={() => setTimeout(() => setActivePage(getActivePage()), 0)}
                      className={`relative flex items-center gap-[3px] lg:px-[9px] xl:px-[12px] py-[6px] lg:text-[12.5px] xl:text-[13.5px] font-semibold rounded-[8px] transition-all duration-200 whitespace-nowrap ${
                        activePage === link.label
                          ? "text-[#154895] bg-[rgba(21,72,149,0.07)]"
                          : "text-gray-600 hover:text-[#154895] hover:bg-[rgba(21,72,149,0.05)]"
                      }`}
                    >
                      {link.label}
                      {link.children && (
                        <ChevronDown
                          size={11}
                          strokeWidth={2.5}
                          className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
                        />
                      )}
                      {/* Animated active underline dot */}
                      {activePage === link.label && (
                        <motion.span
                          layoutId="nav-active-dot"
                          className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[12px] h-[2px] rounded-full bg-[#154895]"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>

                    {/* Desktop dropdown panel */}
                    <AnimatePresence>
                      {link.children && activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          onMouseEnter={() => handleMouseEnter(link.label)}
                          onMouseLeave={handleMouseLeave}
                          className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[260px] bg-white rounded-[16px] border border-gray-100 shadow-[0_8px_40px_rgba(0,0,0,0.1)] overflow-hidden z-50"
                        >
                          {/* Dropdown header label */}
                          <div className="px-4 pt-3 pb-2 border-b border-gray-50">
                            <p className="text-[10px] font-bold text-gray-400 tracking-[0.1em] uppercase">
                              {link.label === "Services" ? "What we offer" : link.label}
                            </p>
                          </div>

                          {/* Dropdown items */}
                          <div className="p-2">
                            {link.children.map((child, ci) => (
                              <motion.a
                                key={child.label}
                                href={child.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  setActiveDropdown(null);
                                  navigateWithLoader(child.href);
                                }}
                                initial={{ opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: ci * 0.04, duration: 0.2 }}
                                className="flex items-center gap-3 px-3 py-[9px] rounded-[10px] group/item hover:bg-[rgba(21,72,149,0.06)] transition-colors duration-150"
                              >
                                <div className="w-[32px] h-[32px] rounded-[8px] bg-gray-50 flex items-center justify-center text-gray-400 group-hover/item:bg-[#154895] group-hover/item:text-white transition-all duration-200 flex-shrink-0">
                                  <child.icon size={15} strokeWidth={2} />
                                </div>
                                <div className="min-w-0">
                                  <div className="text-[13px] font-semibold text-gray-700 group-hover/item:text-[#154895] transition-colors duration-150 leading-none mb-[4px] truncate">
                                    {child.label}
                                  </div>
                                  {child.desc && (
                                    <div className="text-[11px] text-gray-400 truncate">
                                      {child.desc}
                                    </div>
                                  )}
                                </div>
                                <ArrowRight
                                  size={12}
                                  className="ml-auto text-gray-300 group-hover/item:text-[#154895] group-hover/item:translate-x-[2px] transition-all duration-200 flex-shrink-0"
                                />
                              </motion.a>
                            ))}
                          </div>

                          {/* Footer CTA — "View all services" only for Services dropdown */}
                          {link.label === "Services" && (
                            <a
                              href="/services"
                              onClick={(e) => {
                                e.preventDefault();
                                setActiveDropdown(null);
                                navigateWithLoader("/services");
                              }}
                              className="px-4 py-3 bg-[#f8faff] border-t border-gray-100 flex items-center justify-between group/footer hover:bg-[#f2f6ff] transition-colors"
                            >
                              <span className="text-[11px] text-gray-500 font-semibold group-hover/footer:text-[#154895]">
                                View all services
                              </span>
                              <ArrowRight size={12} className="text-[#154895] group-hover/footer:translate-x-1 transition-transform" />
                            </a>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>

              {/* ── Desktop CTA buttons ─────────────────────────── */}
              {/* <div className="hidden lg:flex items-center lg:gap-2 xl:gap-3 flex-shrink-0"> */}
              <div className="hidden lg:flex items-center flex-shrink-0">
                <a
                  href="tel:+965 5098 7778"
                  className="flex items-center gap-[4px] lg:text-[12px] xl:text-[13px] font-bold text-gray-600 hover:text-[#154895] transition-colors duration-200 px-1 xl:px-3  rounded-[8px] hover:bg-[rgba(21,72,149,0.05)] whitespace-nowrap"
                >
                  <Phone size={13} strokeWidth={2.5} className="text-[#154895]" />
                  <span className="hidden xl:inline">+965 5098 7778</span>
                  <span className="xl:hidden">Call Us</span>
                </a>

                <a
                  href="/contact"
                  className="group relative flex items-center  bg-[#154895] hover:bg-[#1a58b8] text-white lg:text-[12px] xl:text-[13px] font-bold lg:px-2 xl:px-4 py-[9px] rounded-[9px] overflow-hidden transition-all duration-250 shadow-[0_2px_10px_rgba(21,72,149,0.25)] hover:shadow-[0_4px_18px_rgba(21,72,149,0.35)] hover:-translate-y-[1px] active:translate-y-0 whitespace-nowrap"
                >
                  {/* Shimmer sweep on hover */}
                  <span className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[120%] transition-transform duration-500 bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-12 pointer-events-none" />
                  Submit Vacancy
                  <ArrowRight size={13} className="group-hover:translate-x-[3px] transition-transform duration-200 flex-shrink-0" />
                </a>
              </div>

              {/* ── Mobile hamburger ───────────────────────────── */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-[10px] hover:bg-gray-100 transition-colors duration-200 text-gray-700"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.span
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X size={20} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu size={20} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* ── Scroll progress bar (brand-primary #154895) ───────
              scaleX is driven by scrollYProgress (0→1) via useTransform.
              The bar is hidden (opacity 0) until the user starts scrolling. */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] w-full bg-[#154895] origin-left"
            style={{ scaleX, opacity: scrolled ? 1 : 0 }}
          />
        </motion.header>
      </div>

      {/* ── Mobile menu panel ─────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ top: totalHeaderHeight + 8 }}
              className="fixed inset-x-3 z-50 bg-white rounded-[18px] border border-gray-100 shadow-[0_12px_48px_rgba(0,0,0,0.14)] overflow-hidden lg:hidden"
            >
              {/* Stats strip */}
              <div className="flex items-center justify-around bg-[#f4f8ff] border-b border-[rgba(21,72,149,0.1)] px-4 py-3">
                {stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-[16px] font-bold text-[#154895] leading-none">{s.num}</div>
                    <div className="text-[10px] text-gray-400 font-semibold mt-[3px] uppercase tracking-wide">{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Nav links */}
              <nav className="px-3 pt-3 pb-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.045, duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {link.children ? (
                      <>
                        {/* Accordion toggle button */}
                        <button
                          onClick={() => toggleMobileDropdown(link.label)}
                          className="w-full flex items-center justify-between px-4 py-3 text-[14px] font-semibold text-gray-700 hover:text-[#154895] hover:bg-[rgba(21,72,149,0.05)] rounded-[10px] transition-all duration-200"
                        >
                          {link.label}
                          <ChevronDown
                            size={14}
                            className={`text-gray-400 transition-transform duration-250 ${
                              mobileOpenDropdown === link.label ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        {/* Accordion body — animated height */}
                        <AnimatePresence>
                          {mobileOpenDropdown === link.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="ml-3 pl-3 border-l-2 border-[rgba(21,72,149,0.15)] mb-1">
                                {link.children.map((child) => (
                                  <a
                                    key={child.label}
                                    href={child.href}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setMobileOpen(false);
                                      navigateWithLoader(child.href);
                                    }}
                                    className="flex items-center gap-3 px-3 py-[9px] text-[13px] font-medium text-gray-600 hover:text-[#154895] hover:bg-[rgba(21,72,149,0.04)] rounded-[8px] transition-all duration-150"
                                  >
                                    <child.icon size={14} className="text-gray-400 flex-shrink-0" />
                                    {child.label}
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      /* Plain link */
                      <a
                        href={link.href}
                        onClick={() => {
                          setTimeout(() => setActivePage(getActivePage()), 0);
                          setMobileOpen(false);
                        }}
                        className={`flex items-center px-4 py-3 text-[14px] font-semibold rounded-[10px] transition-all duration-200 ${
                          activePage === link.label
                            ? "text-[#154895] bg-[rgba(21,72,149,0.07)]"
                            : "text-gray-700 hover:text-[#154895] hover:bg-[rgba(21,72,149,0.05)]"
                        }`}
                      >
                        {link.label}
                      </a>
                    )}
                  </motion.div>
                ))}
              </nav>

              {/* Bottom CTA strip */}
              <div className="px-3 pb-4 pt-2 border-t border-gray-50 flex flex-col gap-2">
                <a
                  href="tel:+97444434386"
                  className="flex items-center justify-center gap-2 py-[11px] text-[13px] font-bold text-gray-600 border border-gray-200 rounded-[10px] hover:border-[#154895] hover:text-[#154895] transition-all duration-200"
                >
                  <Phone size={14} className="text-[#154895]" />
                 +965 5098 7778
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 py-[11px] text-[13px] font-bold text-white bg-[#154895] rounded-[10px] hover:bg-[#1a58b8] transition-colors duration-200 shadow-[0_2px_10px_rgba(21,72,149,0.25)]"
                  >
                    <FileText size={14} />
                    Hire Talent
                  </a>
                  <a
                    href="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 py-[11px] text-[13px] font-bold text-[#154895] border border-[rgba(21,72,149,0.3)] rounded-[10px] hover:bg-[rgba(21,72,149,0.05)] transition-all duration-200"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// import { useState, useEffect, useRef } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useMotionValueEvent,
//   useTransform,
// } from "framer-motion";
// import {
//   Menu,
//   X,
//   ChevronDown,
//   Phone,
//   Globe,
//   Briefcase,
//   Users,
//   ShieldCheck,
//   ArrowRight,
//   FileText,
//   Clock3,
//   Search,
//   UserCheck,
//   Info,
//   Building2,
//   UserCircle2,
//   MapPin,
// } from "lucide-react";
// // import logo from "../../assets/logo1.jpeg";
// import logo from "../../assets/image.png";

// // ── Brand palette (pulled from the Star House logo) ───────────────
// // Navy  : deep blue used across the logo wordmark, header/footer bars
// // Gold  : accent used for the star, tagline and diagonal ribbon
// const BRAND = {
//   navy: "#0d2a56",      // dark navy — header/footer bars, "RECRUITMENT COMPANY" text
//   navyDark: "#081a38",
//   royal: "#1d4fa0",     // brighter royal blue — "STAR HOUSE" wordmark, buttons, active links
//   royalLight: "#3766b8",
//   gold: "#d1a125",      // solid gold — tagline text, diagonal ribbon
//   goldLight: "#eccd76",
// };

// // ── Company details ───────────────────────────────────────────────
// const COMPANY = {
//   name: "Star House Recruitment Company",
//   tagline: "Manpower Recruitment & Human Resources",
//   phoneDisplay: "+965 5098 7778",
//   phoneHref: "tel:+96550987778",
//   address: "Hawalli, Block 11, Koutiba Street, Building 21, Beside Grand Hyper Market, Office No. 8, Kuwait",
//   addressShort: "Hawalli, Block 11, Kuwait",
// };

// // ── Nav link definitions ─────────────────────────────────────────
// const navLinks = [
//   { label: "Home", href: "/" },
//   {
//     label: "Services",
//     href: "#services",
//     children: [
//       {
//         label: "Domestic Recruitment",
//         href: "/services#domestic",
//         icon: Briefcase,
//         desc: "Kuwait local talent acquisition",
//       },
//       {
//         label: "Overseas Recruitment",
//         href: "/services#overseas",
//         icon: Globe,
//         desc: "From 28+ approved source nations",
//       },
//       {
//         label: "Local Staffing",
//         href: "/services#staffing",
//         icon: UserCheck,
//         desc: "Flexible workforce solutions",
//       },
//       {
//         label: "Mass Recruitment",
//         href: "/services/#mass",
//         icon: Users,
//         desc: "Large-scale corporate campaigns",
//       },
//       {
//         label: "Executive Search",
//         href: "/services#executive",
//         icon: Search,
//         desc: "Leadership and C-level hiring",
//       },
//       {
//         label: "Temp Staffing",
//         href: "/services#temp",
//         icon: Clock3,
//         desc: "Short-term and project-based staffing",
//       },
//     ],
//   },

//   {
//     label: "Company",
//     href: "/about",
//     children: [
//       {
//         label: "About Us",
//         href: "/about",
//         icon: Info,
//         desc: "Our story, mission and values",
//       },
//       {
//         label: "Industries",
//         href: "/industries",
//         icon: Building2,
//         desc: "Sectors we specialise in",
//       },
//       {
//         label: "Our Clients",
//         href: "/clients",
//         icon: UserCircle2,
//         desc: "Trusted by 300+ organisations",
//       },
//       //  { label: "Global Network",
//       //   href: "/networks",
//       //   icon: Globe,
//       //  desc: "Delivering impact globally"
//       // },
//     ],
//   },
//   {label:"Mass Recruitment Campaign",
//     href:"/services/mass"
//   },
//    { label: "Global Network",
//         href: "/networks"},
//    { label: "Jobs", href: "/jobs" },
//   { label: "Blog", href: "/blog" },
//   { label: "Contact", href: "/contact" },
// ];

// const stats = [
//   { num: "20K+", label: "Deployed" },
//   { num: "300+", label: "Clients" },
//   { num: "28+",  label: "Countries" },
// ];

// // ── Hard-navigate helper (forces full reload + hash scroll) ──────
// function hardNavigate(url) {
//   const target = new URL(url, window.location.origin);
//   const isSamePath = target.pathname === window.location.pathname;

//   if (isSamePath && target.hash) {
//     sessionStorage.setItem("__scrollToHash", target.hash);
//     window.location.href = url;
//     window.location.reload();
//   } else {
//     window.location.href = url;
//   }
// }

// // ── Component ────────────────────────────────────────────────────
// export default function Navbar() {
//   const [scrolled, setScrolled]             = useState(false);
//   const [mobileOpen, setMobileOpen]         = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   // Track which mobile accordion is open by label (supports multiple dropdowns)
//   const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);
//   const [pageLoading, setPageLoading]       = useState(false);

//   const certBarRef      = useRef(null);
//   const navbarRef       = useRef(null);
//   const dropdownTimeout = useRef(null);

//   const [certBarHeight, setCertBarHeight] = useState(0);
//   const [navbarHeight,  setNavbarHeight]  = useState(0);

//   // ── Scroll progress bar ────────────────────────────────────────
//   // useScroll tracks how far the user has scrolled the page (0 → 1).
//   // useTransform maps that 0–1 range to a CSS scaleX value (0 → 1)
//   // which we apply to a fixed-width bar at the bottom of the navbar.
//   const { scrollYProgress, scrollY } = useScroll();
//   const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

//   // ── Scrolled shadow state ──────────────────────────────────────
//   useMotionValueEvent(scrollY, "change", (latest) => {
//     setScrolled(latest > 24);
//   });

//   // ── Active page detection ──────────────────────────────────────
//   const getActivePage = () => {
//     const path = window.location.pathname;
//     const matched = navLinks.find((link) => {
//       if (link.href === "/") return path === "/";
//       return path.startsWith(link.href) && link.href !== "#services";
//     });
//     return matched?.label ?? "";
//   };
//   const [activePage, setActivePage] = useState(getActivePage);

//   // ── Restore hash scroll after same-path reload ─────────────────
//   useEffect(() => {
//     const hash = sessionStorage.getItem("__scrollToHash");
//     if (hash) {
//       sessionStorage.removeItem("__scrollToHash");
//       const id = hash.replace("#", "");
//       const attempt = (retries = 8) => {
//         const el = document.getElementById(id);
//         if (el) {
//           el.scrollIntoView({ behavior: "smooth", block: "start" });
//         } else if (retries > 0) {
//           setTimeout(() => attempt(retries - 1), 120);
//         }
//       };
//       setTimeout(() => attempt(), 200);
//     }
//   }, []);

//   // ── Measure cert-bar + navbar height for mobile panel offset ──
//   useEffect(() => {
//     const measure = () => {
//       if (certBarRef.current) setCertBarHeight(certBarRef.current.offsetHeight);
//       if (navbarRef.current)  setNavbarHeight(navbarRef.current.offsetHeight);
//     };
//     measure();
//     const ro = new ResizeObserver(measure);
//     if (certBarRef.current) ro.observe(certBarRef.current);
//     if (navbarRef.current)  ro.observe(navbarRef.current);
//     return () => ro.disconnect();
//   }, []);

//   // ── Active page on browser back/forward ───────────────────────
//   useEffect(() => {
//     const onPop = () => setActivePage(getActivePage());
//     window.addEventListener("popstate", onPop);
//     return () => window.removeEventListener("popstate", onPop);
//   }, []);

//   // ── Close mobile menu on desktop resize ───────────────────────
//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth >= 1280) setMobileOpen(false); };
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   // ── Lock body scroll while mobile menu is open ────────────────
//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [mobileOpen]);

//   // ── Desktop dropdown hover helpers ────────────────────────────
//   const handleMouseEnter = (label) => {
//     clearTimeout(dropdownTimeout.current);
//     setActiveDropdown(label);
//   };
//   const handleMouseLeave = () => {
//     dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
//   };

//   // ── Navigate with a brief loader flash ────────────────────────
//   const navigateWithLoader = (url) => {
//     setPageLoading(true);
//     setTimeout(() => hardNavigate(url), 300);
//   };

//   // ── Toggle a mobile accordion (close if same, open if different)
//   const toggleMobileDropdown = (label) => {
//     setMobileOpenDropdown((prev) => (prev === label ? null : label));
//   };

//   const totalHeaderHeight = certBarHeight + navbarHeight;

//   return (
//     <>
//       {/* Spacer so page content starts below the fixed header */}
//       <div style={{ height: totalHeaderHeight }} aria-hidden="true" />

//       <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">

//         {/* ── Top info bar (navy, gold divider) ─────────────────── */}
//         <div
//           ref={certBarRef}
//           className="flex-shrink-0 border-b-2"
//           style={{ backgroundColor: BRAND.navy, borderColor: BRAND.gold }}
//         >
//           <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
//             <div className="flex flex-col sm:flex-row items-center justify-between py-[6px] sm:py-[7px] gap-y-[2px]">
//               <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] sm:text-[12px] font-semibold text-white">
//                 <span className="flex items-center gap-1">
//                   <MapPin size={12} style={{ color: BRAND.goldLight }} />
//                   {COMPANY.addressShort}
//                 </span>
//                 <span className="hidden xs:flex items-center gap-1">
//                   <span style={{ color: BRAND.goldLight }} className="font-bold">✓</span>
//                   ISO 9001 Certified
//                 </span>
//               </div>
//               <a
//                 href={COMPANY.phoneHref}
//                 className="hidden md:flex items-center gap-1 text-[11px] sm:text-[12px] font-bold text-white hover:opacity-90 transition-opacity"
//               >
//                 <Phone size={12} style={{ color: BRAND.goldLight }} />
//                 {COMPANY.phoneDisplay}
//               </a>
//             </div>
//           </div>
//         </div>

//         {/* ── Main navbar ───────────────────────────────────────── */}
//         <motion.header
//           ref={navbarRef}
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//           className={`flex-shrink-0 transition-all duration-500 relative ${
//             scrolled
//               ? "bg-white/96 backdrop-blur-2xl shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
//               : "bg-white/95 backdrop-blur-md"
//           }`}
//         >
//           <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-10">
//             <div className="flex items-center justify-between h-[60px] sm:h-[68px] lg:h-[72px] gap-2 md:gap-4">

//               {/* Logo */}
//               <a href="/" className="flex items-center flex-shrink-0">
//                 <img
//                   src={logo}
//                   alt={`${COMPANY.name} Logo`}
//                   className="h-8 sm:h-10 md:h-11 lg:h-12 xl:h-14 w-auto object-contain transition-all duration-300"
//                 />
//               </a>

//               {/* Tagline badge — desktop only, gold-on-navy chip like the letterhead */}
//               <div
//                 className="hidden 2xl:flex items-center gap-[6px] rounded-full px-3 py-[5px] flex-shrink-0 border"
//                 style={{ backgroundColor: "#f4f0e2", borderColor: "rgba(201,162,39,0.35)" }}
//               >
//                 <span className="relative flex h-[7px] w-[7px]">
//                   <span
//                     className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
//                     style={{ backgroundColor: BRAND.gold }}
//                   />
//                   <span
//                     className="relative inline-flex rounded-full h-[7px] w-[7px]"
//                     style={{ backgroundColor: BRAND.gold }}
//                   />
//                 </span>
//                 <span
//                   className="text-[11px] font-semibold tracking-wide whitespace-nowrap"
//                   style={{ color: BRAND.royal }}
//                 >
//                   {COMPANY.tagline}
//                 </span>
//               </div>

//               {/* ── Desktop nav ─────────────────────────────────── */}
//               <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1">
//                 {navLinks.map((link) => (
//                   <div
//                     key={link.label}
//                     className="relative"
//                     onMouseEnter={() => link.children && handleMouseEnter(link.label)}
//                     onMouseLeave={handleMouseLeave}
//                   >
//                     <a
//                       href={link.href}
//                       onClick={() => setTimeout(() => setActivePage(getActivePage()), 0)}
//                       className="relative flex items-center gap-[3px] px-[8px] 2xl:px-[12px] py-[6px] text-[12.5px] 2xl:text-[13.5px] font-semibold rounded-[8px] transition-all duration-200 whitespace-nowrap"
//                       style={
//                         activePage === link.label
//                           ? { color: BRAND.royal, backgroundColor: "rgba(29,79,160,0.07)" }
//                           : { color: "#4b5563" }
//                       }
//                       onMouseOver={(e) => {
//                         if (activePage !== link.label) {
//                           e.currentTarget.style.color = BRAND.royal;
//                           e.currentTarget.style.backgroundColor = "rgba(29,79,160,0.05)";
//                         }
//                       }}
//                       onMouseOut={(e) => {
//                         if (activePage !== link.label) {
//                           e.currentTarget.style.color = "#4b5563";
//                           e.currentTarget.style.backgroundColor = "transparent";
//                         }
//                       }}
//                     >
//                       {link.label}
//                       {link.children && (
//                         <ChevronDown
//                           size={11}
//                           strokeWidth={2.5}
//                           className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
//                         />
//                       )}
//                       {/* Animated active underline dot — gold, matching the logo star */}
//                       {activePage === link.label && (
//                         <motion.span
//                           layoutId="nav-active-dot"
//                           className="absolute bottom-[2px] left-1/2 -translate-x-1/2 w-[12px] h-[2px] rounded-full"
//                           style={{ backgroundColor: BRAND.gold }}
//                           transition={{ type: "spring", stiffness: 380, damping: 30 }}
//                         />
//                       )}
//                     </a>

//                     {/* Desktop dropdown panel */}
//                     <AnimatePresence>
//                       {link.children && activeDropdown === link.label && (
//                         <motion.div
//                           initial={{ opacity: 0, y: 6, scale: 0.97 }}
//                           animate={{ opacity: 1, y: 0, scale: 1 }}
//                           exit={{ opacity: 0, y: 6, scale: 0.97 }}
//                           transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
//                           onMouseEnter={() => handleMouseEnter(link.label)}
//                           onMouseLeave={handleMouseLeave}
//                           className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-[260px] bg-white rounded-[16px] border border-gray-100 shadow-[0_8px_40px_rgba(0,0,0,0.1)] overflow-hidden z-50"
//                         >
//                           {/* Dropdown header label */}
//                           <div className="px-4 pt-3 pb-2 border-b border-gray-50">
//                             <p className="text-[10px] font-bold text-gray-400 tracking-[0.1em] uppercase">
//                               {link.label === "Services" ? "What we offer" : link.label}
//                             </p>
//                           </div>

//                           {/* Dropdown items */}
//                           <div className="p-2">
//                             {link.children.map((child, ci) => (
//                               <motion.a
//                                 key={child.label}
//                                 href={child.href}
//                                 onClick={(e) => {
//                                   e.preventDefault();
//                                   setActiveDropdown(null);
//                                   navigateWithLoader(child.href);
//                                 }}
//                                 initial={{ opacity: 0, x: -6 }}
//                                 animate={{ opacity: 1, x: 0 }}
//                                 transition={{ delay: ci * 0.04, duration: 0.2 }}
//                                 className="flex items-center gap-3 px-3 py-[9px] rounded-[10px] group/item transition-colors duration-150"
//                                 style={{ "--hover-bg": "rgba(29,79,160,0.06)" }}
//                                 onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "rgba(29,79,160,0.06)")}
//                                 onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
//                               >
//                                 <div
//                                   className="w-[32px] h-[32px] rounded-[8px] bg-gray-50 flex items-center justify-center text-gray-400 transition-all duration-200 flex-shrink-0 group-hover/item:text-white"
//                                   style={{ "--hover-bg": BRAND.royal }}
//                                   onMouseOver={(e) => (e.currentTarget.style.backgroundColor = BRAND.royal)}
//                                   onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "")}
//                                 >
//                                   <child.icon size={15} strokeWidth={2} />
//                                 </div>
//                                 <div className="min-w-0">
//                                   <div
//                                     className="text-[13px] font-semibold text-gray-700 transition-colors duration-150 leading-none mb-[4px] truncate group-hover/item:[color:var(--brand-navy)]"
//                                     style={{ "--brand-navy": BRAND.royal }}
//                                   >
//                                     {child.label}
//                                   </div>
//                                   {child.desc && (
//                                     <div className="text-[11px] text-gray-400 truncate">
//                                       {child.desc}
//                                     </div>
//                                   )}
//                                 </div>
//                                 <ArrowRight
//                                   size={12}
//                                   className="ml-auto text-gray-300 group-hover/item:translate-x-[2px] transition-all duration-200 flex-shrink-0"
//                                   style={{ color: undefined }}
//                                 />
//                               </motion.a>
//                             ))}
//                           </div>

//                           {/* Footer CTA — "View all services" only for Services dropdown */}
//                           {link.label === "Services" && (
//                             <a
//                               href="/services"
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 setActiveDropdown(null);
//                                 navigateWithLoader("/services");
//                               }}
//                               className="px-4 py-3 flex items-center justify-between group/footer transition-colors border-t border-gray-100"
//                               style={{ backgroundColor: "#f8faff" }}
//                             >
//                               <span
//                                 className="text-[11px] font-semibold"
//                                 style={{ color: BRAND.royal, opacity: 0.75 }}
//                               >
//                                 View all services
//                               </span>
//                               <ArrowRight size={12} style={{ color: BRAND.royal }} className="group-hover/footer:translate-x-1 transition-transform" />
//                             </a>
//                           )}
//                         </motion.div>
//                       )}
//                     </AnimatePresence>
//                   </div>
//                 ))}
//               </nav>

//               {/* ── Desktop CTA buttons ─────────────────────────── */}
//               <div className="hidden xl:flex items-center gap-1 flex-shrink-0">
//                 <a
//                   href={COMPANY.phoneHref}
//                   className="hidden 2xl:flex items-center gap-[4px] text-[13px] font-bold text-gray-600 transition-colors duration-200 px-3 rounded-[8px] whitespace-nowrap"
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.color = BRAND.royal;
//                     e.currentTarget.style.backgroundColor = "rgba(29,79,160,0.05)";
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.color = "";
//                     e.currentTarget.style.backgroundColor = "transparent";
//                   }}
//                 >
//                   <Phone size={13} strokeWidth={2.5} style={{ color: BRAND.royal }} />
//                   <span>{COMPANY.phoneDisplay}</span>
//                 </a>

//                 <a
//                   href="/contact"
//                   className="group relative flex items-center text-white text-[12.5px] 2xl:text-[13px] font-bold px-3 2xl:px-4 py-[9px] rounded-[9px] overflow-hidden transition-all duration-250 hover:-translate-y-[1px] active:translate-y-0 whitespace-nowrap"
//                   style={{
//                     backgroundColor: BRAND.royal,
//                     boxShadow: "0 2px 10px rgba(29,79,160,0.35)",
//                     borderBottom: `2px solid ${BRAND.gold}`,
//                   }}
//                 >
//                   {/* Shimmer sweep on hover, gold tint */}
//                   <span
//                     className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[120%] transition-transform duration-500 skew-x-12 pointer-events-none"
//                     style={{ background: `linear-gradient(90deg, transparent, ${BRAND.goldLight}33, transparent)` }}
//                   />
//                   Submit Vacancy
//                   <ArrowRight size={13} className="group-hover:translate-x-[3px] transition-transform duration-200 flex-shrink-0" />
//                 </a>
//               </div>

//               {/* ── Mobile hamburger ───────────────────────────── */}
//               <button
//                 onClick={() => setMobileOpen(!mobileOpen)}
//                 className="xl:hidden w-10 h-10 flex items-center justify-center rounded-[10px] hover:bg-gray-100 transition-colors duration-200 text-gray-700"
//                 aria-label="Toggle menu"
//               >
//                 <AnimatePresence mode="wait">
//                   {mobileOpen ? (
//                     <motion.span
//                       key="x"
//                       initial={{ rotate: -90, opacity: 0 }}
//                       animate={{ rotate: 0, opacity: 1 }}
//                       exit={{ rotate: 90, opacity: 0 }}
//                       transition={{ duration: 0.18 }}
//                     >
//                       <X size={20} />
//                     </motion.span>
//                   ) : (
//                     <motion.span
//                       key="menu"
//                       initial={{ rotate: 90, opacity: 0 }}
//                       animate={{ rotate: 0, opacity: 1 }}
//                       exit={{ rotate: -90, opacity: 0 }}
//                       transition={{ duration: 0.18 }}
//                     >
//                       <Menu size={20} />
//                     </motion.span>
//                   )}
//                 </AnimatePresence>
//               </button>
//             </div>
//           </div>

//           {/* ── Scroll progress bar (gold, matching the logo star) ──
//               scaleX is driven by scrollYProgress (0→1) via useTransform.
//               The bar is hidden (opacity 0) until the user starts scrolling. */}
//           <motion.div
//             className="absolute bottom-0 left-0 h-[2px] w-full origin-left"
//             style={{ scaleX, opacity: scrolled ? 1 : 0, backgroundColor: BRAND.gold }}
//           />
//         </motion.header>
//       </div>

//       {/* ── Mobile menu panel ─────────────────────────────────────── */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <>
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.25 }}
//               onClick={() => setMobileOpen(false)}
//               className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm xl:hidden"
//             />

//             {/* Panel */}
//             <motion.div
//               initial={{ opacity: 0, y: -12 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -12 }}
//               transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
//               style={{ top: totalHeaderHeight + 8 }}
//               className="fixed inset-x-3 z-50 bg-white rounded-[18px] border border-gray-100 shadow-[0_12px_48px_rgba(0,0,0,0.14)] overflow-hidden xl:hidden"
//             >
//               {/* Stats strip */}
//               <div
//                 className="flex items-center justify-around border-b px-4 py-3"
//                 style={{ backgroundColor: "#f4f0e2", borderColor: "rgba(201,162,39,0.25)" }}
//               >
//                 {stats.map((s) => (
//                   <div key={s.label} className="text-center">
//                     <div className="text-[16px] font-bold leading-none" style={{ color: BRAND.royal }}>{s.num}</div>
//                     <div className="text-[10px] text-gray-400 font-semibold mt-[3px] uppercase tracking-wide">{s.label}</div>
//                   </div>
//                 ))}
//               </div>

//               {/* Address strip */}
//               <div className="flex items-start gap-2 px-4 pt-3 pb-1 text-[11px] text-gray-500">
//                 <MapPin size={13} style={{ color: BRAND.gold }} className="flex-shrink-0 mt-[1px]" />
//                 <span>{COMPANY.address}</span>
//               </div>

//               {/* Nav links */}
//               <nav className="px-3 pt-2 pb-2">
//                 {navLinks.map((link, i) => (
//                   <motion.div
//                     key={link.label}
//                     initial={{ opacity: 0, x: -12 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: i * 0.045, duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
//                   >
//                     {link.children ? (
//                       <>
//                         {/* Accordion toggle button */}
//                         <button
//                           onClick={() => toggleMobileDropdown(link.label)}
//                           className="w-full flex items-center justify-between px-4 py-3 text-[14px] font-semibold text-gray-700 rounded-[10px] transition-all duration-200"
//                           onMouseOver={(e) => {
//                             e.currentTarget.style.color = BRAND.royal;
//                             e.currentTarget.style.backgroundColor = "rgba(29,79,160,0.05)";
//                           }}
//                           onMouseOut={(e) => {
//                             e.currentTarget.style.color = "";
//                             e.currentTarget.style.backgroundColor = "transparent";
//                           }}
//                         >
//                           {link.label}
//                           <ChevronDown
//                             size={14}
//                             className={`text-gray-400 transition-transform duration-250 ${
//                               mobileOpenDropdown === link.label ? "rotate-180" : ""
//                             }`}
//                           />
//                         </button>

//                         {/* Accordion body — animated height */}
//                         <AnimatePresence>
//                           {mobileOpenDropdown === link.label && (
//                             <motion.div
//                               initial={{ height: 0, opacity: 0 }}
//                               animate={{ height: "auto", opacity: 1 }}
//                               exit={{ height: 0, opacity: 0 }}
//                               transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
//                               className="overflow-hidden"
//                             >
//                               <div
//                                 className="ml-3 pl-3 mb-1 border-l-2"
//                                 style={{ borderColor: "rgba(201,162,39,0.35)" }}
//                               >
//                                 {link.children.map((child) => (
//                                   <a
//                                     key={child.label}
//                                     href={child.href}
//                                     onClick={(e) => {
//                                       e.preventDefault();
//                                       setMobileOpen(false);
//                                       navigateWithLoader(child.href);
//                                     }}
//                                     className="flex items-center gap-3 px-3 py-[9px] text-[13px] font-medium text-gray-600 rounded-[8px] transition-all duration-150"
//                                     onMouseOver={(e) => {
//                                       e.currentTarget.style.color = BRAND.royal;
//                                       e.currentTarget.style.backgroundColor = "rgba(29,79,160,0.04)";
//                                     }}
//                                     onMouseOut={(e) => {
//                                       e.currentTarget.style.color = "";
//                                       e.currentTarget.style.backgroundColor = "transparent";
//                                     }}
//                                   >
//                                     <child.icon size={14} className="text-gray-400 flex-shrink-0" />
//                                     {child.label}
//                                   </a>
//                                 ))}
//                               </div>
//                             </motion.div>
//                           )}
//                         </AnimatePresence>
//                       </>
//                     ) : (
//                       /* Plain link */
//                       <a
//                         href={link.href}
//                         onClick={() => {
//                           setTimeout(() => setActivePage(getActivePage()), 0);
//                           setMobileOpen(false);
//                         }}
//                         className="flex items-center px-4 py-3 text-[14px] font-semibold rounded-[10px] transition-all duration-200"
//                         style={
//                           activePage === link.label
//                             ? { color: BRAND.royal, backgroundColor: "rgba(29,79,160,0.07)" }
//                             : { color: "#374151" }
//                         }
//                       >
//                         {link.label}
//                       </a>
//                     )}
//                   </motion.div>
//                 ))}
//               </nav>

//               {/* Bottom CTA strip */}
//               <div className="px-3 pb-4 pt-2 border-t border-gray-50 flex flex-col gap-2">
//                 <a
//                   href={COMPANY.phoneHref}
//                   className="flex items-center justify-center gap-2 py-[11px] text-[13px] font-bold text-gray-600 border border-gray-200 rounded-[10px] transition-all duration-200"
//                   style={{ borderColor: undefined }}
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.borderColor = BRAND.royal;
//                     e.currentTarget.style.color = BRAND.royal;
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.borderColor = "";
//                     e.currentTarget.style.color = "";
//                   }}
//                 >
//                   <Phone size={14} style={{ color: BRAND.royal }} />
//                   {COMPANY.phoneDisplay}
//                 </a>
//                 <div className="grid grid-cols-2 gap-2">
//                   <a
//                     href="/contact"
//                     onClick={() => setMobileOpen(false)}
//                     className="flex items-center justify-center gap-2 py-[11px] text-[13px] font-bold text-white rounded-[10px] transition-colors duration-200"
//                     style={{
//                       backgroundColor: BRAND.royal,
//                       boxShadow: "0 2px 10px rgba(29,79,160,0.3)",
//                       borderBottom: `2px solid ${BRAND.gold}`,
//                     }}
//                   >
//                     <FileText size={14} />
//                     Hire Talent
//                   </a>
//                   <a
//                     href="/contact"
//                     onClick={() => setMobileOpen(false)}
//                     className="flex items-center justify-center gap-2 py-[11px] text-[13px] font-bold rounded-[10px] border transition-all duration-200"
//                     style={{ color: BRAND.royal, borderColor: "rgba(29,79,160,0.3)" }}
//                   >
//                     Contact Us
//                   </a>
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }

// import { useState, useEffect, useRef } from "react";
// import {
//   motion,
//   AnimatePresence,
//   useScroll,
//   useMotionValueEvent,
// } from "framer-motion";
// import {
//   Menu, X, ChevronDown, Phone, Globe, Briefcase, Users, ShieldCheck,
//   ArrowRight, FileText, Clock3, Search, UserCheck, Info, Building2,
//   UserCircle2, MapPin, BadgeCheck,
// } from "lucide-react";
// import logo from "../../assets/image.png";

// /* ── Brand palette (from the Star House logo) ─────────────────── */
// const BRAND = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   royalLight: "#3766b8",
//   gold: "#d1a125",
//   goldLight: "#eccd76",
// };

// /* ── Company details ──────────────────────────────────────────── */
// const COMPANY = {
//   name: "Star House Recruitment Company",
//   phoneDisplay: "+965 5098 7778",
//   phoneHref: "tel:+96550987778",
//   address:
//     "Hawalli, Block 11, Koutiba Street, Building 21, Beside Grand Hyper Market, Office No. 8, Kuwait",
//   addressShort: "Hawalli, Block 11, Kuwait",
// };

// /* ── Navigation ───────────────────────────────────────────────── */
// const navLinks = [
//   { label: "Home", href: "/" },
//   {
//     label: "Services",
//     href: "/services",
//     variant: "mega",
//     children: [
//       { label: "Domestic Recruitment", href: "/services#domestic", icon: Briefcase, desc: "Kuwait local talent acquisition" },
//       { label: "Overseas Recruitment", href: "/services#overseas", icon: Globe, desc: "From 28+ approved source nations" },
//       { label: "Local Staffing", href: "/services#staffing", icon: UserCheck, desc: "Flexible workforce solutions" },
//       { label: "Mass Recruitment", href: "/services/#mass", icon: Users, desc: "Large-scale corporate campaigns" },
//       { label: "Executive Search", href: "/services#executive", icon: Search, desc: "Leadership and C-level hiring" },
//       { label: "Temp Staffing", href: "/services#temp", icon: Clock3, desc: "Short-term and project-based staffing" },
//     ],
//   },
//   {
//     label: "Company",
//     href: "/about",
//     variant: "list",
//     children: [
//       { label: "About Us", href: "/about", icon: Info, desc: "Our story, mission and values" },
//       { label: "Industries", href: "/industries", icon: Building2, desc: "Sectors we specialise in" },
//       { label: "Our Clients", href: "/clients", icon: UserCircle2, desc: "Trusted by 300+ organisations" },
//       { label: "Global Network", href: "/networks", icon: Globe, desc: "Delivering impact globally" },
//     ],
//   },
//   { label: "Jobs", href: "/jobs" },
//   { label: "Blog", href: "/blog" },
//   { label: "Contact", href: "/contact" },
// ];

// const campaignLink = { label: "Mass Recruitment Campaign", href: "/services/mass" };

// const stats = [
//   { num: "20K+", label: "Deployed" },
//   { num: "300+", label: "Clients" },
//   { num: "28+", label: "Countries" },
// ];

// /* ── Hard-navigate helper (full reload + hash scroll) ─────────── */
// function hardNavigate(url) {
//   const target = new URL(url, window.location.origin);
//   const isSamePath = target.pathname === window.location.pathname;
//   if (isSamePath && target.hash) {
//     sessionStorage.setItem("__scrollToHash", target.hash);
//     window.location.href = url;
//     window.location.reload();
//   } else {
//     window.location.href = url;
//   }
// }

// /* ── Active page detection (matches links and their children) ─── */
// function getActivePage() {
//   const path = window.location.pathname;
//   if (path === "/") return "Home";
//   if (path.startsWith(campaignLink.href)) return campaignLink.label;
//   const match = navLinks.find((l) => {
//     if (l.href === "/") return false;
//     if (path.startsWith(l.href)) return true;
//     return l.children?.some((c) => path.startsWith(c.href.split("#")[0].replace(/\/$/, "")) && c.href.split("#")[0] !== "/");
//   });
//   return match?.label ?? "";
// }

// /* ── Desktop dropdown content ─────────────────────────────────── */
// function DropdownItem({ child, onNavigate, compact }) {
//   return (
//     <a
//       href={child.href}
//       onClick={(e) => { e.preventDefault(); onNavigate(child.href); }}
//       className="group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#1d4fa0]/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4fa0]/40"
//     >
//       <span className="mt-[1px] flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[#1d4fa0]/[0.07] text-[#1d4fa0] transition-colors group-hover/item:bg-[#1d4fa0] group-hover/item:text-white">
//         <child.icon size={16} strokeWidth={2} />
//       </span>
//       <span className="min-w-0">
//         <span className="block text-[13.5px] font-semibold leading-tight text-slate-800 group-hover/item:text-[#1d4fa0]">
//           {child.label}
//         </span>
//         {child.desc && (
//           <span className={`mt-1 block text-[12px] leading-snug text-slate-500 ${compact ? "truncate" : ""}`}>
//             {child.desc}
//           </span>
//         )}
//       </span>
//     </a>
//   );
// }

// /* ── Component ────────────────────────────────────────────────── */
// export default function Navbar({ spacer = true }) {
//   const [scrolled, setScrolled] = useState(false);
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [activeDropdown, setActiveDropdown] = useState(null);
//   const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);
//   const [pageLoading, setPageLoading] = useState(false);
//   const [activePage, setActivePage] = useState(getActivePage);

//   const certBarRef = useRef(null);
//   const navbarRef = useRef(null);
//   const dropdownTimeout = useRef(null);
//   const [headerHeight, setHeaderHeight] = useState(0);

//   const { scrollYProgress, scrollY } = useScroll();
//   useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 16));

//   /* Restore hash scroll after same-path reload */
//   useEffect(() => {
//     const hash = sessionStorage.getItem("__scrollToHash");
//     if (!hash) return;
//     sessionStorage.removeItem("__scrollToHash");
//     const id = hash.replace("#", "");
//     const attempt = (retries = 8) => {
//       const el = document.getElementById(id);
//       if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//       else if (retries > 0) setTimeout(() => attempt(retries - 1), 120);
//     };
//     setTimeout(() => attempt(), 200);
//   }, []);

//   /* Measure header so the spacer and mobile panel line up */
//   useEffect(() => {
//     const measure = () => {
//       const a = certBarRef.current?.offsetHeight ?? 0;
//       const b = navbarRef.current?.offsetHeight ?? 0;
//       setHeaderHeight(a + b);
//       // Lets pages offset their own content / sticky bars: var(--header-h)
//       document.documentElement.style.setProperty("--header-h", `${a + b}px`);
//     };
//     measure();
//     const ro = new ResizeObserver(measure);
//     certBarRef.current && ro.observe(certBarRef.current);
//     navbarRef.current && ro.observe(navbarRef.current);
//     return () => ro.disconnect();
//   }, []);

//   useEffect(() => {
//     const onPop = () => setActivePage(getActivePage());
//     window.addEventListener("popstate", onPop);
//     return () => window.removeEventListener("popstate", onPop);
//   }, []);

//   useEffect(() => {
//     const onResize = () => { if (window.innerWidth >= 1280) setMobileOpen(false); };
//     window.addEventListener("resize", onResize);
//     return () => window.removeEventListener("resize", onResize);
//   }, []);

//   useEffect(() => {
//     document.body.style.overflow = mobileOpen ? "hidden" : "";
//     return () => { document.body.style.overflow = ""; };
//   }, [mobileOpen]);

//   /* Close dropdown / menu with Escape */
//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === "Escape") { setActiveDropdown(null); setMobileOpen(false); }
//     };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, []);

//   const openDropdown = (label) => {
//     clearTimeout(dropdownTimeout.current);
//     setActiveDropdown(label);
//   };
//   const closeDropdown = () => {
//     dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
//   };

//   const navigateWithLoader = (url) => {
//     setActiveDropdown(null);
//     setMobileOpen(false);
//     setPageLoading(true);
//     setTimeout(() => hardNavigate(url), 300);
//   };

//   const linkClass = (label) =>
//     `relative flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-[13.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4fa0]/40 ${
//       activePage === label
//         ? "text-[#1d4fa0]"
//         : "text-slate-600 hover:text-[#1d4fa0] hover:bg-[#1d4fa0]/[0.05]"
//     }`;

//   return (
//     <>
//       {/* Spacer so page content starts below the fixed header */}
//       {spacer && <div style={{ height: headerHeight }} aria-hidden="true" />}

//       {/* Page-transition loader */}
//       <AnimatePresence>
//         {pageLoading && (
//           <motion.div
//             initial={{ scaleX: 0, opacity: 1 }}
//             animate={{ scaleX: 1 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.45, ease: "easeOut" }}
//             className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left"
//             style={{ backgroundImage: `linear-gradient(to right, ${BRAND.royal}, ${BRAND.gold})` }}
//           />
//         )}
//       </AnimatePresence>

//       <div className="fixed left-0 right-0 top-0 z-50 flex flex-col">
//         {/* ── Utility bar ─────────────────────────────────────── */}
//         <div ref={certBarRef} className="flex-shrink-0" style={{ backgroundColor: BRAND.navyDark }}>
//           <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-[7px] text-[12px] text-white/80 sm:px-6 lg:px-8 xl:px-10">
//             <div className="flex min-w-0 items-center gap-4 sm:gap-6">
//               <span className="hidden min-w-0 items-center gap-1.5 sm:flex">
//                 <MapPin size={13} style={{ color: BRAND.goldLight }} className="flex-shrink-0" />
//                 <span className="truncate">{COMPANY.addressShort}</span>
//               </span>
//               <span className="flex items-center gap-1.5 font-medium">
//                 <BadgeCheck size={13} style={{ color: BRAND.goldLight }} />
//                 ISO 9001 certified
//               </span>
//               <span className="hidden items-center gap-1.5 font-medium lg:flex">
//                 <ShieldCheck size={13} style={{ color: BRAND.goldLight }} />
//                 Licensed recruitment agency
//               </span>
//             </div>
//             <a
//               href={COMPANY.phoneHref}
//               className="flex flex-shrink-0 items-center gap-1.5 font-semibold text-white transition-opacity hover:opacity-80"
//             >
//               <Phone size={12} style={{ color: BRAND.goldLight }} />
//               {COMPANY.phoneDisplay}
//             </a>
//           </div>
//           <div className="h-px w-full" style={{ backgroundImage: `linear-gradient(to right, transparent, ${BRAND.gold}, transparent)`, opacity: 0.7 }} />
//         </div>

//         {/* ── Main navbar ─────────────────────────────────────── */}
//         <header
//           ref={navbarRef}
//           className={`relative flex-shrink-0 bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${
//             scrolled ? "shadow-[0_6px_28px_rgba(13,42,86,0.10)]" : "border-b border-slate-200/70"
//           }`}
//         >
//           <div className="mx-auto flex h-[62px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-[68px] sm:px-6 lg:h-[76px] lg:px-8 xl:px-10">
//             {/* Logo */}
//             <a href="/" className="flex flex-shrink-0 items-center" aria-label={`${COMPANY.name} home`}>
//               <img
//                 src={logo}
//                 alt={`${COMPANY.name} logo`}
//                 className="h-9 w-auto object-contain sm:h-10 lg:h-12 xl:h-[52px]"
//               />
//             </a>

//             {/* ── Desktop nav ───────────────────────────────── */}
//             <nav className="hidden flex-1 items-center justify-center gap-0.5 xl:flex" aria-label="Main">
//               {navLinks.map((link) => (
//                 <div
//                   key={link.label}
//                   className="relative"
//                   onMouseEnter={() => link.children && openDropdown(link.label)}
//                   onMouseLeave={closeDropdown}
//                 >
//                   <a
//                     href={link.href}
//                     onClick={(e) => {
//                       if (link.children) { e.preventDefault(); setActiveDropdown((p) => (p === link.label ? null : link.label)); return; }
//                       setTimeout(() => setActivePage(getActivePage()), 0);
//                     }}
//                     aria-haspopup={link.children ? "true" : undefined}
//                     aria-expanded={link.children ? activeDropdown === link.label : undefined}
//                     className={linkClass(link.label)}
//                   >
//                     {link.label}
//                     {link.children && (
//                       <ChevronDown
//                         size={13}
//                         strokeWidth={2.5}
//                         className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""}`}
//                       />
//                     )}
//                     {activePage === link.label && (
//                       <motion.span
//                         layoutId="nav-active"
//                         className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full"
//                         style={{ backgroundColor: BRAND.gold }}
//                         transition={{ type: "spring", stiffness: 380, damping: 30 }}
//                       />
//                     )}
//                   </a>

//                   <AnimatePresence>
//                     {link.children && activeDropdown === link.label && (
//                       <motion.div
//                         initial={{ opacity: 0, y: 8, x: "-50%" }}
//                         animate={{ opacity: 1, y: 0, x: "-50%" }}
//                         exit={{ opacity: 0, y: 8, x: "-50%" }}
//                         transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
//                         onMouseEnter={() => openDropdown(link.label)}
//                         onMouseLeave={closeDropdown}
//                         className={`absolute left-1/2 top-full z-50 pt-3 ${link.variant === "mega" ? "w-[640px]" : "w-[310px]"}`}
//                       >
//                         <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_16px_48px_rgba(13,42,86,0.14)]">
//                           <div
//                             className={`p-2 ${link.variant === "mega" ? "grid grid-cols-2" : "flex flex-col"}`}
//                           >
//                             {link.children.map((child) => (
//                               <DropdownItem
//                                 key={child.label}
//                                 child={child}
//                                 onNavigate={navigateWithLoader}
//                                 compact={link.variant !== "mega"}
//                               />
//                             ))}
//                           </div>

//                           {link.label === "Services" && (
//                             <div className="flex items-center justify-between border-t border-slate-100 bg-[#f6f8fd] px-5 py-3">
//                               <a
//                                 href="/services"
//                                 onClick={(e) => { e.preventDefault(); navigateWithLoader("/services"); }}
//                                 className="group/all flex items-center gap-1.5 text-[12.5px] font-semibold text-[#1d4fa0]"
//                               >
//                                 View all services
//                                 <ArrowRight size={13} className="transition-transform group-hover/all:translate-x-1" />
//                               </a>
//                               <a
//                                 href={COMPANY.phoneHref}
//                                 className="flex items-center gap-1.5 text-[12.5px] font-medium text-slate-500 hover:text-[#1d4fa0]"
//                               >
//                                 <Phone size={12} />
//                                 Talk to our team
//                               </a>
//                             </div>
//                           )}
//                         </div>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               ))}
//             </nav>

//             {/* ── Desktop actions ───────────────────────────── */}
//             <div className="hidden flex-shrink-0 items-center gap-3 xl:flex">
//               <a
//                 href={campaignLink.href}
//                 onClick={() => setTimeout(() => setActivePage(getActivePage()), 0)}
//                 className="flex items-center gap-2 whitespace-nowrap rounded-lg border px-3 py-[9px] text-[12.5px] font-semibold transition-colors hover:bg-[#d1a125]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d1a125]/50"
//                 style={{
//                   color: BRAND.navy,
//                   borderColor: "rgba(209,161,37,0.55)",
//                   backgroundColor: activePage === campaignLink.label ? "rgba(209,161,37,0.12)" : "transparent",
//                 }}
//               >
//                 <span className="relative flex h-[7px] w-[7px]">
//                   <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ backgroundColor: BRAND.gold }} />
//                   <span className="relative inline-flex h-[7px] w-[7px] rounded-full" style={{ backgroundColor: BRAND.gold }} />
//                 </span>
//                 Mass Recruitment Campaign
//               </a>

//               <a
//                 href="/contact"
//                 className="group relative flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-lg px-4 py-[10px] text-[13px] font-bold text-white shadow-[0_3px_12px_rgba(13,42,86,0.28)] transition-all hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4fa0]/50"
//                 style={{
//                   backgroundImage: `linear-gradient(to right, ${BRAND.navy}, ${BRAND.royal})`,
//                   borderBottom: `2px solid ${BRAND.gold}`,
//                 }}
//               >
//                 Submit Vacancy
//                 <ArrowRight size={14} className="transition-transform group-hover:translate-x-[3px]" />
//               </a>
//             </div>

//             {/* ── Mobile toggle ─────────────────────────────── */}
//             <button
//               onClick={() => setMobileOpen((o) => !o)}
//               className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1d4fa0]/40 xl:hidden"
//               aria-label={mobileOpen ? "Close menu" : "Open menu"}
//               aria-expanded={mobileOpen}
//             >
//               {mobileOpen ? <X size={21} /> : <Menu size={21} />}
//             </button>
//           </div>

//           {/* Scroll progress */}
//           <motion.div
//             className="absolute bottom-0 left-0 h-[2px] w-full origin-left"
//             style={{ scaleX: scrollYProgress, opacity: scrolled ? 1 : 0, backgroundColor: BRAND.gold }}
//           />
//         </header>
//       </div>

//       {/* ── Mobile menu ─────────────────────────────────────────── */}
//       <AnimatePresence>
//         {mobileOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.2 }}
//               onClick={() => setMobileOpen(false)}
//               className="fixed inset-0 z-40 bg-slate-900/30 backdrop-blur-sm xl:hidden"
//             />

//             <motion.div
//               initial={{ opacity: 0, y: -10 }}
//               animate={{ opacity: 1, y: 0 }}
//               exit={{ opacity: 0, y: -10 }}
//               transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
//               style={{ top: headerHeight + 8, maxHeight: `calc(100vh - ${headerHeight + 20}px)` }}
//               className="fixed inset-x-3 z-50 flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_16px_56px_rgba(13,42,86,0.22)] xl:hidden"
//             >
//               {/* Stats */}
//               <div className="grid flex-shrink-0 grid-cols-3 divide-x divide-white/10" style={{ backgroundColor: BRAND.navy }}>
//                 {stats.map((s) => (
//                   <div key={s.label} className="py-3 text-center">
//                     <div className="text-[17px] font-bold leading-none text-white">{s.num}</div>
//                     <div className="mt-1 text-[11px] font-medium" style={{ color: BRAND.goldLight }}>{s.label}</div>
//                   </div>
//                 ))}
//               </div>

//               <div className="flex-1 overflow-y-auto">
//                 <div className="flex items-start gap-2 px-4 pb-1 pt-3 text-[12px] text-slate-500">
//                   <MapPin size={13} style={{ color: BRAND.gold }} className="mt-[2px] flex-shrink-0" />
//                   <span>{COMPANY.address}</span>
//                 </div>

//                 <nav className="px-3 py-2" aria-label="Mobile">
//                   {navLinks.map((link) => (
//                     <div key={link.label}>
//                       {link.children ? (
//                         <>
//                           <button
//                             onClick={() => setMobileOpenDropdown((p) => (p === link.label ? null : link.label))}
//                             aria-expanded={mobileOpenDropdown === link.label}
//                             className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-[14.5px] font-semibold text-slate-700 transition-colors hover:bg-[#1d4fa0]/[0.05] hover:text-[#1d4fa0]"
//                           >
//                             {link.label}
//                             <ChevronDown
//                               size={15}
//                               className={`text-slate-400 transition-transform duration-200 ${mobileOpenDropdown === link.label ? "rotate-180" : ""}`}
//                             />
//                           </button>
//                           <AnimatePresence initial={false}>
//                             {mobileOpenDropdown === link.label && (
//                               <motion.div
//                                 initial={{ height: 0, opacity: 0 }}
//                                 animate={{ height: "auto", opacity: 1 }}
//                                 exit={{ height: 0, opacity: 0 }}
//                                 transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
//                                 className="overflow-hidden"
//                               >
//                                 <div className="mb-1 ml-5 border-l-2 pl-3" style={{ borderColor: "rgba(209,161,37,0.45)" }}>
//                                   {link.children.map((child) => (
//                                     <a
//                                       key={child.label}
//                                       href={child.href}
//                                       onClick={(e) => { e.preventDefault(); navigateWithLoader(child.href); }}
//                                       className="flex items-center gap-3 rounded-lg px-3 py-[10px] text-[13.5px] font-medium text-slate-600 transition-colors hover:bg-[#1d4fa0]/[0.05] hover:text-[#1d4fa0]"
//                                     >
//                                       <child.icon size={15} className="flex-shrink-0 text-slate-400" />
//                                       {child.label}
//                                     </a>
//                                   ))}
//                                 </div>
//                               </motion.div>
//                             )}
//                           </AnimatePresence>
//                         </>
//                       ) : (
//                         <a
//                           href={link.href}
//                           onClick={() => { setTimeout(() => setActivePage(getActivePage()), 0); setMobileOpen(false); }}
//                           className={`flex items-center rounded-xl px-4 py-3 text-[14.5px] font-semibold transition-colors ${
//                             activePage === link.label
//                               ? "bg-[#1d4fa0]/[0.07] text-[#1d4fa0]"
//                               : "text-slate-700 hover:bg-[#1d4fa0]/[0.05] hover:text-[#1d4fa0]"
//                           }`}
//                         >
//                           {link.label}
//                         </a>
//                       )}
//                     </div>
//                   ))}

//                   <a
//                     href={campaignLink.href}
//                     onClick={() => setMobileOpen(false)}
//                     className="mt-1 flex items-center gap-2 rounded-xl border px-4 py-3 text-[14px] font-semibold"
//                     style={{ color: BRAND.navy, borderColor: "rgba(209,161,37,0.55)", backgroundColor: "rgba(209,161,37,0.08)" }}
//                   >
//                     <span className="h-[7px] w-[7px] rounded-full" style={{ backgroundColor: BRAND.gold }} />
//                     {campaignLink.label}
//                   </a>
//                 </nav>
//               </div>

//               {/* Actions */}
//               <div className="flex-shrink-0 space-y-2 border-t border-slate-100 bg-[#f6f8fd] p-3">
//                 <a
//                   href={COMPANY.phoneHref}
//                   className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-[11px] text-[13.5px] font-bold text-slate-700 transition-colors hover:border-[#1d4fa0] hover:text-[#1d4fa0]"
//                 >
//                   <Phone size={14} style={{ color: BRAND.royal }} />
//                   {COMPANY.phoneDisplay}
//                 </a>
//                 <div className="grid grid-cols-2 gap-2">
//                   <a
//                     href="/contact"
//                     onClick={() => setMobileOpen(false)}
//                     className="flex items-center justify-center gap-2 rounded-xl py-[11px] text-[13.5px] font-bold text-white"
//                     style={{
//                       backgroundImage: `linear-gradient(to right, ${BRAND.navy}, ${BRAND.royal})`,
//                       borderBottom: `2px solid ${BRAND.gold}`,
//                     }}
//                   >
//                     <FileText size={14} />
//                     Hire Talent
//                   </a>
//                   <a
//                     href="/jobs"
//                     onClick={() => setMobileOpen(false)}
//                     className="flex items-center justify-center gap-2 rounded-xl border bg-white py-[11px] text-[13.5px] font-bold"
//                     style={{ color: BRAND.royal, borderColor: "rgba(29,79,160,0.3)" }}
//                   >
//                     <Briefcase size={14} />
//                     Find Jobs
//                   </a>
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }