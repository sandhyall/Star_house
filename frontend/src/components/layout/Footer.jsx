import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Linkedin,
  Facebook,
  Instagram,
  ArrowRight,
  ChevronRight,
  Send,
  FileText,
  HelpCircle,
  Download,
  BookOpen,
  Award,
} from "lucide-react";
import logo from "../../assets/logo1.jpeg";
import axios from "../../Axios/Axios";

// ── Brand palette (matches Navbar.jsx — pulled from the Star House logo) ──
const BRAND = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  royalLight: "#3766b8",
  gold: "#d1a125",
  goldLight: "#eccd76",
};

// ── Company details ────────────────────────────────────────────────
const COMPANY = {
  legalName: "Star House Recruitment Company W.L.L.",
  phoneDisplay: "+965 5098 7778",
  phoneHref: "tel:+96550987778",
  whatsappHref: "https://wa.me/96550987778",
  email: "hradams2017@gmail.com",
  address:
    "Hawalli, Block 11, Koutiba Street, Building 21, Beside Grand Hyper Market, Office No. 8, Kuwait",
};

const footerLinks = {
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Global Network", href: "/networks" },

    { label: "Mass Recruitment Campaigns", href: "/services/mass" },
    { label: "Contact", href: "/contact" },
  ],
  Services: [
    { label: "Local Recruitment", href: "/services/#local" },
    { label: "Domestic Recruitment", href: "/services/#domestic" },
    { label: "Overseas Recruitment", href: "/services/#overseas" },
    { label: "Executive Search", href: "/services/#executive" },
    { label: "Campaigns", href: "/services/mass" },
  ],
  Resources: [
    { label: "Blog / Insights", href: "/blog" },
    { label: "FAQs", href: "/#" },
    { label: "Download Our Profile", href: "/#" },
    { label: "Service Guide", href: "/#" },
    { label: "Our Clients", href: "/clients" },
  ],
};

const socials = [
  {
    Icon: Linkedin,
    href: "https://linkedin.com",
    label: "LinkedIn",
    hoverColor: "hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:text-white",
  },
  {
    Icon: Facebook,
    href: "https://facebook.com",
    label: "Facebook",
    hoverColor: "hover:bg-[#1877F2] hover:border-[#1877F2] hover:text-white",
  },
  {
    Icon: Instagram,
    href: "https://instagram.com",
    label: "Instagram",
    hoverColor: "hover:bg-[#E1306C] hover:border-[#E1306C] hover:text-white",
  },
  {
    // WhatsApp icon via SVG since lucide doesn't have it
    Icon: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" width="15" height="15">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    href: COMPANY.whatsappHref,
    label: "WhatsApp",
    hoverColor: "hover:bg-[#25D366] hover:border-[#25D366] hover:text-white",
  },
];

const contactItems = [
  {
    Icon: Phone,
    text: COMPANY.phoneDisplay,
    href: COMPANY.phoneHref,
    ariaLabel: "Call us",
  },
  {
    Icon: Mail,
    text: COMPANY.email,
    href: `mailto:${COMPANY.email}`,
    ariaLabel: "Email us",
  },
  {
    Icon: MapPin,
    text: COMPANY.address,
    href: "https://maps.google.com/?q=Hawalli+Block+11+Koutiba+Street+Kuwait",
    ariaLabel: "View on map",
    alignTop: true,
  },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "License & Certifications", href: "/licenses" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = async (e) => {
    e?.preventDefault();
    if (!email || loading) return;

    setLoading(true);
    setError("");

    try {
      const { data } = await axios.post("/enquiry", {
        type: "newsletter",
        email,
      });

      if (data.success) {
        setSubscribed(true);
        setEmail("");
        setTimeout(() => setSubscribed(false), 4000);
      } else {
        setError(data.message || "Something went wrong");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer
      className="font-[Plus_Jakarta_Sans,sans-serif]"
      style={{ background: BRAND.navyDark, color: "#94A3B8" }}
    >
      {/* Top accent line — gold, echoing the letterhead ribbon */}
      <div
        className="h-px w-full"
        style={{
          background: `linear-gradient(to right, transparent, ${BRAND.gold}, transparent)`,
        }}
      />

      {/* Newsletter strip */}
      <div className="border-b border-white/[0.07]">
        <div
          className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10
    flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 sm:gap-6"
        >
          <div className="flex items-center gap-3 shrink-0">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: "rgba(29,79,160,0.25)",
                borderColor: "rgba(29,79,160,0.4)",
              }}
            >
              <Send size={15} style={{ color: BRAND.royalLight }} />
            </div>
            <div>
              <p className="text-[15px] font-extrabold text-white leading-tight">
                Stay in the loop
              </p>
              <p className="text-xs text-slate-500 mt-0.5">
                Recruitment insights · Job alerts · Industry news
              </p>
            </div>
          </div>

          <div className="w-full sm:w-auto sm:max-w-md">
            <form onSubmit={handleSubscribe} className="flex w-full gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                disabled={loading}
                className="flex-1 min-w-0 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-all duration-200 disabled:opacity-60"
                style={{ "--tw-ring-color": "rgba(29,79,160,0.2)" }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "rgba(29,79,160,0.6)";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(29,79,160,0.2)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "";
                  e.currentTarget.style.boxShadow = "";
                }}
              />
              <button
                type="submit"
                disabled={loading}
                className="shrink-0 flex items-center gap-2 text-white text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl transition-all duration-200 whitespace-nowrap disabled:opacity-70"
                style={{
                  backgroundColor: BRAND.royal,
                  borderBottom: `2px solid ${BRAND.gold}`,
                }}
                onMouseOver={(e) =>
                  !loading &&
                  (e.currentTarget.style.backgroundColor = BRAND.royalLight)
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.backgroundColor = BRAND.royal)
                }
              >
                {subscribed ? (
                  "Done ✓"
                ) : loading ? (
                  "Sending..."
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight size={14} className="hidden sm:block" />
                  </>
                )}
              </button>
            </form>
            {error && <p className="text-xs text-red-400 mt-2">{error}</p>}
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16
        grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr_1fr]
        gap-10 sm:gap-x-8 sm:gap-y-10 lg:gap-12"
      >
        {/* Brand column */}
        <div className="col-span-1 sm:col-span-2 lg:col-span-1 flex flex-col">
          <img
            src={logo}
            alt="Star House Recruitment Company"
            className="h-14 sm:h-16 w-auto object-contain object-left mb-5"
          />

          <p className="text-sm text-slate-400 leading-relaxed mb-6 max-w-sm">
            Your trusted recruitment partner — connecting top talent with
            leading employers across Kuwait and beyond.
          </p>

          <ul className="flex flex-col gap-3 mb-7">
            {contactItems.map(({ Icon, text, href, ariaLabel, alignTop }) => (
              <li key={ariaLabel}>
                <a
                  href={href}
                  aria-label={ariaLabel}
                  target={
                    href.startsWith("https://maps") ? "_blank" : undefined
                  }
                  rel={
                    href.startsWith("https://maps")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group inline-flex gap-3 text-sm text-slate-400 hover:text-white transition-colors duration-200"
                >
                  <span
                    className={`shrink-0 w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center
                      transition-all duration-200
                      ${alignTop ? "mt-0.5" : ""}`}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = "rgba(29,79,160,0.4)";
                      e.currentTarget.style.backgroundColor =
                        "rgba(29,79,160,0.1)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.backgroundColor = "";
                    }}
                  >
                    <Icon
                      size={13}
                      className="text-slate-400 group-hover:[color:var(--icon-hover)] transition-colors duration-200"
                      style={{ "--icon-hover": BRAND.royalLight }}
                    />
                  </span>
                  <span className="break-all sm:break-normal">{text}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {socials.map(({ Icon, href, label, hoverColor }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10
                  text-slate-400 transition-all duration-200 ${hoverColor}`}
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(footerLinks).map(([title, links]) => (
          <div key={title}>
            <p className="text-[10.5px] font-bold tracking-[2px] uppercase text-white mb-5">
              {title}
            </p>
            <ul className="flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-[13px] text-slate-500 hover:text-white transition-colors duration-200"
                  >
                    <ChevronRight
                      size={11}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0"
                      style={{ color: BRAND.gold }}
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px mx-4 sm:mx-6 bg-white/[0.07]" />

      {/* Bottom bar */}
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 py-5
        flex flex-col sm:flex-row items-center justify-between gap-3
        text-[12.5px] text-slate-600"
      >
        <div className="text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights
            reserved.
          </p>
          <p className="mt-0.5 flex items-center gap-1.5 justify-center sm:justify-start">
            <Award size={12} style={{ color: BRAND.gold }} />
            Licensed Manpower & Recruitment Company — Kuwait
          </p>
          <p className="mt-0.5">
            Designed by{" "}
            <span className="font-semibold" style={{ color: BRAND.royalLight }}>
              Sandesh Innovations
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 flex-wrap justify-center">
          {legalLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-slate-300 transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
