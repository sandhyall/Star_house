// // import { useState } from "react"
// // import { motion, AnimatePresence } from "framer-motion"
// // import {
// //   Phone, Mail, MapPin, Send, CheckCircle, ChevronDown,
// //   Plus, Minus, Linkedin, Facebook, Instagram,
// //   Clock, Shield, Star, Users
// // } from "lucide-react"
// // import Navbar from "../components/layout/Navbar"
// // import Footer from "../components/layout/Footer"
// // import Container from "../components/ui/Container"
// // import SectionHeading from "../components/ui/SectionHeading"
// // import axios from "axios";
// // import api from "../Axios/Axios"

// // const ease = [0.22, 1, 0.36, 1]

// // const fadeUp = {
// //   hidden: { opacity: 0, y: 30 },
// //   visible: (i = 0) => ({
// //     opacity: 1, y: 0,
// //     transition: { duration: 0.7, ease, delay: i * 0.1 },
// //   }),
// // }

// // const FAQS = [
// //   {
// //     q: "What information should I prepare before contacting you?",
// //     a: "For employers, have your job requirements, headcount, preferred countries, and target start date ready. For job seekers, an updated CV and your preferred role or destination country helps us assist you faster.",
// //   },
// //   {
// //     q: "How quickly will you respond to my enquiry?",
// //     a: "We aim to respond to all inquiries within 24 business hours. For urgent manpower needs, call us directly at +974 4443 4386 — our team is available Sun–Thu, 8am–6pm.",
// //   },
// //   {
// //     q: "Can I visit your office without an appointment?",
// //     a: "Walk-ins are welcome during business hours at our Doha office. Scheduling an appointment in advance ensures a dedicated consultant is available to give you their full attention.",
// //   },
// //   {
// //     q: "Which countries do you source workers from?",
// //     a: "We source from 28+ countries across Asia, Africa, Europe, and the Middle East — including India, Philippines, Pakistan, Nepal, Bangladesh, Ghana, Kenya, Nigeria, and more.",
// //   },
// //   {
// //     q: "Is there a fee for job seekers?",
// //     a: "No. Our recruitment services are completely free for job seekers. We are compensated by the hiring employers, never by candidates.",
// //   },
// //   {
// //     q: "How do I submit a CV or manpower request?",
// //     a: "You can use the contact form on this page, email us at info@asliyarecruitment.com, or call +974 4443 4386. For bulk hiring enquiries, include your required headcount, roles, and timeline.",
// //   },
// // ]

// // const BG_CSS = `
// //   @keyframes blob-drift-1 {
// //     0%,100%{ transform:scale(1) translate(0,0); opacity:.16; }
// //     40%    { transform:scale(1.18) translate(28px,-18px); opacity:.24; }
// //     70%    { transform:scale(.9)  translate(-16px,12px); opacity:.12; }
// //   }
// //   @keyframes blob-drift-2 {
// //     0%,100%{ transform:scale(1.1) translate(0,0); opacity:.10; }
// //     35%    { transform:scale(.88) translate(-22px,16px); opacity:.18; }
// //     65%    { transform:scale(1.22) translate(14px,-10px); opacity:.08; }
// //   }
// //   .blob-1 { animation: blob-drift-1 11s ease-in-out infinite; }
// //   .blob-2 { animation: blob-drift-2 14s ease-in-out infinite; }

// //   @keyframes spin-ring { to { transform: rotate(360deg); } }
// //   .ring-cw  { animation: spin-ring 24s linear infinite; }
// //   .ring-ccw { animation: spin-ring 30s linear infinite reverse; }

// //   @keyframes hero-shimmer {
// //     0%   { background-position: -200% center; }
// //     100% { background-position:  200% center; }
// //   }
// //   .shimmer-text {
// //     background: linear-gradient(90deg,#fff 0%,rgba(255,255,255,.35) 40%,#fff 60%,rgba(255,255,255,.35) 100%);
// //     background-size: 200% auto;
// //     -webkit-background-clip: text;
// //     -webkit-text-fill-color: transparent;
// //     background-clip: text;
// //     animation: hero-shimmer 4s linear infinite;
// //   }

// //   .glass-card {
// //     background: rgba(255,255,255,0.72);
// //     backdrop-filter: blur(16px);
// //     -webkit-backdrop-filter: blur(16px);
// //     border: 1px solid rgba(255,255,255,0.9);
// //     box-shadow: 0 4px 24px rgba(21,72,149,0.08), 0 1px 4px rgba(21,72,149,0.04);
// //   }
// //   .glass-card-hover {
// //     transition: transform 0.35s cubic-bezier(.22,1,.36,1), box-shadow 0.35s;
// //   }
// //   .glass-card-hover:hover {
// //     transform: translateY(-5px);
// //     box-shadow: 0 20px 48px rgba(21,72,149,0.13), 0 1px 4px rgba(21,72,149,0.06);
// //   }

// //   .input-field {
// //     background: rgba(255,255,255,0.8);
// //     border: 1.5px solid rgba(21,72,149,0.12);
// //     border-radius: 14px;
// //     padding: 14px 16px;
// //     font-size: 14px;
// //     width: 100%;
// //     outline: none;
// //     transition: border-color .2s, box-shadow .2s;
// //     color: #111;
// //   }
// //   .input-field::placeholder { color: #9ca3af; }
// //   .input-field:focus {
// //     border-color: #154895;
// //     box-shadow: 0 0 0 3px rgba(21,72,149,0.1);
// //   }

// //   .select-field {
// //     background: rgba(255,255,255,0.8);
// //     border: 1.5px solid rgba(21,72,149,0.12);
// //     border-radius: 14px;
// //     padding: 14px 16px;
// //     font-size: 14px;
// //     width: 100%;
// //     outline: none;
// //     appearance: none;
// //     cursor: pointer;
// //     transition: border-color .2s, box-shadow .2s;
// //     color: #111;
// //   }
// //   .select-field:focus {
// //     border-color: #154895;
// //     box-shadow: 0 0 0 3px rgba(21,72,149,0.1);
// //   }
// // `

// // function SelectWrap({ children }) {
// //   return (
// //     <div className="relative">
// //       {children}
// //       <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
// //     </div>
// //   )
// // }

// // export default function Contact() {
// //   const [form, setForm] = useState({
// //     fullName: "", company: "", email: "", phone: "",
// //     enquiryType: "", industry: "", message: "", agreed: false,
// //   })
// //   const [submitting, setSubmitting] = useState(false)
// //   const [success, setSuccess] = useState(false)
// //   const [openFaq, setOpenFaq] = useState(null)

// //   const handleChange = (e) => {
// //     const { name, value, type, checked } = e.target
// //     setForm(p => ({ ...p, [name]: type === "checkbox" ? checked : value }))
// //   }

// //   // const handleSubmit = () => {
// //   //   if (!form.fullName || !form.email || !form.message || !form.agreed) return
// //   //   setSubmitting(true)
// //   //   setTimeout(() => { setSubmitting(false); setSuccess(true) }, 1500)
// //   // }


// // // const handleSubmit = async () => {
// // //   try {
// // //     setSubmitting(true);

// // //     const { data } = await axios.post(
// // //       "http://localhost:5000/api/contact",
// // //       form
// // //     );

// // //     if (data.success) {
// // //       setSuccess(true);
// // //     }
// // //   } catch (error) {
// // //     console.error(error);
// // //     alert("Failed to send message");
// // //   } finally {
// // //     setSubmitting(false);
// // //   }
// // // };


// // const handleSubmit = async () => {
// //   try {
// //     setSubmitting(true);

// // const { data } = await api.post("/enquiry", {
// //   type: "contact",
// //   ...form
// // });

// //     if (data.success) {
// //       setSuccess(true);
// //     }
// //   } catch (error) {
// //     console.error(error);
// //     alert("Failed to send message");
// //   } finally {
// //     setSubmitting(false);
// //   }
// // };

// //   const handleReset = () => {
// //     setForm({ fullName: "", company: "", email: "", phone: "", enquiryType: "", industry: "", message: "", agreed: false })
// //     setSuccess(false)
// //   }

// //   return (
// //     <div className="min-h-screen font-sans" style={{ background: "#f4f8ff" }}>
// //       <style>{BG_CSS}</style>
// //       <Navbar />

// //       {/* ── 1. HERO ──────────────────────────────────────────────────────── */}
// //       <section className="relative overflow-hidden pt-16 pb-16"
// //         style={{ background: "linear-gradient(135deg, #154895 0%, #0d2f6b 55%, #0a1e4a 100%)" }}>

// //         {/* Blobs */}
// //         <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //           <div className="blob-1 absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full blur-3xl" style={{ background: "#2a5ccc" }} />
// //           <div className="blob-2 absolute -bottom-32 -right-32 w-[440px] h-[440px] rounded-full blur-3xl" style={{ background: "#e62224" }} />
// //           <div className="absolute inset-0 opacity-[0.045]"
// //             style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
// //           <div className="ring-cw  absolute top-12 right-20 w-52 h-52 border-2 border-dashed border-white/10 rounded-full" />
// //           <div className="ring-ccw absolute bottom-10 left-14 w-36 h-36 border-2 border-dashed border-white/10 rounded-full" />
// //         </div>

// //         <Container className="relative z-10">
// //           {/* Breadcrumb */}
// //           <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.5 }}
// //             className="flex items-center gap-2 text-white/50 text-sm mb-8 font-medium">
// //             <a href="/" className="hover:text-white/80 transition-colors">Home</a>
// //             <span>/</span>
// //             <span className="text-white/80">Contact Us</span>
// //           </motion.div>

// //           <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
// //             transition={{ delay: 0.05, duration: 0.5 }}
// //             className="inline-flex items-center gap-2.5 bg-white/10 border border-white/20 rounded-full px-5 py-2.5 mb-8">
// //             <span className="w-2 h-2 rounded-full bg-[#e62224] animate-pulse" />
// //             <span className="text-white/90 text-sm font-semibold">Response Within 24 Hours — Always</span>
// //           </motion.div>

// //           <motion.h1
// //             initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.15, duration: 0.75, ease }}
// //             className="shimmer-text text-5xl xl:text-6xl font-black leading-tight max-w-2xl mb-5"
// //             style={{ fontFamily: "'Playfair Display', serif" }}>
// //             Get In Touch With Our Team
// //           </motion.h1>

// //           <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.28, duration: 0.65 }}
// //             className="text-white/65 text-xl leading-relaxed max-w-xl mb-10">
// //             Whether you need to hire talent or scale your workforce — we're ready to help and will respond within 24 hours.
// //           </motion.p>

// //           {/* Contact pills */}
// //           <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
// //             transition={{ delay: 0.42, duration: 0.6 }}
// //             className="flex flex-wrap gap-3">
// //             {[
// //               { icon: Phone, text: "+974 4443 4386", href: "tel:+97444434386" },
// //               { icon: Mail, text: "business@asliyarecruitment.com", href: "mailto:business@asliyarecruitment.com" },
// //               { icon: MapPin, text: "Muntaza Trading Center, Doha", href: "#office" },
// //             ].map(({ icon: Icon, text, href }) => (
// //               <a key={text} href={href}
// //                 className="flex items-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-5 py-2.5 text-white text-sm font-medium hover:bg-white/20 transition-colors duration-200">
// //                 <Icon className="w-4 h-4 text-[#e62224]" />
// //                 {text}
// //               </a>
// //             ))}
// //           </motion.div>
// //         </Container>

// //         {/* Wave */}
// //         <div className="absolute bottom-0 left-0 right-0">
// //           <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
// //             <path d="M0 60V30C240 0 480 60 720 30C960 0 1200 60 1440 30V60H0Z" fill="#f4f8ff" />
// //           </svg>
// //         </div>
// //       </section>

// //       {/* ── 2. FORM + INFO ───────────────────────────────────────────────── */}
// //       <section className="py-28" style={{ background: "#f4f8ff" }}>
// //         {/* Dot grid */}
// //         <div className="absolute inset-0 pointer-events-none opacity-[0.035]"
// //           style={{ backgroundImage: "radial-gradient(circle, #154895 1.5px, transparent 1.5px)", backgroundSize: "28px 28px" }} />

// //         <Container>
// //           <div className="grid lg:grid-cols-5 gap-10 items-start">

// //             {/* FORM — 3 cols */}
// //             <motion.div
// //               initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
// //               viewport={{ once: true }} transition={{ duration: 0.7, ease }}
// //               className="lg:col-span-3 glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden"
// //             >
// //               {/* Top stripe */}
// //               <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
// //                 style={{ background: "linear-gradient(90deg, #154895, #e62224)" }} />

// //               <AnimatePresence mode="wait">
// //                 {success ? (
// //                   <motion.div key="success"
// //                     initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
// //                     exit={{ opacity: 0 }} transition={{ duration: 0.4, ease }}
// //                     className="flex flex-col items-center justify-center py-16 text-center">
// //                     <div className="w-20 h-20 rounded-full bg-emerald-50 border-4 border-emerald-200 flex items-center justify-center mx-auto mb-6">
// //                       <CheckCircle className="w-10 h-10 text-emerald-500" />
// //                     </div>
// //                     <h3 className="text-2xl font-black text-gray-900 mb-3">Message Sent!</h3>
// //                     <p className="text-gray-500 mb-8 max-w-sm">Our team will contact you within 24 hours with a tailored recruitment plan.</p>
// //                     <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
// //                       onClick={handleReset}
// //                       className="bg-[#154895] text-white rounded-2xl px-8 py-4 font-bold hover:bg-[#0d2f6b] transition-colors">
// //                       Send Another Message
// //                     </motion.button>
// //                   </motion.div>
// //                 ) : (
// //                   <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
// //                     <h3 className="text-2xl font-black text-gray-900 mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
// //                       Send Us a Message
// //                     </h3>
// //                     <p className="text-sm text-gray-400 mb-6">Free consultation · Response within 24 hours · No obligations</p>
// //                     <div className="h-px bg-gradient-to-r from-[#154895]/20 via-[#e62224]/20 to-transparent mb-7" />

// //                     <div className="space-y-4">
// //                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                         <div>
// //                           <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
// //                             Full Name <span className="text-[#e62224]">*</span>
// //                           </label>
// //                           <input name="fullName" value={form.fullName} onChange={handleChange}
// //                             placeholder="Your full name" className="input-field" />
// //                         </div>
// //                         <div>
// //                           <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Company Name</label>
// //                           <input name="company" value={form.company} onChange={handleChange}
// //                             placeholder="Your company" className="input-field" />
// //                         </div>
// //                       </div>

// //                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //                         <div>
// //                           <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
// //                             Email Address <span className="text-[#e62224]">*</span>
// //                           </label>
// //                           <input name="email" type="email" value={form.email} onChange={handleChange}
// //                             placeholder="you@company.com" className="input-field" />
// //                         </div>
// //                         <div>
// //                           <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Phone / WhatsApp</label>
// //                           <input name="phone" type="tel" value={form.phone} onChange={handleChange}
// //                             placeholder="+974 ..." className="input-field" />
// //                         </div>
// //                       </div>

// //                       <div>
// //                         <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Enquiry Type</label>
// //                         <SelectWrap>
// //                           <select name="enquiryType" value={form.enquiryType} onChange={handleChange} className="select-field">
// //                             <option value="">Select enquiry type…</option>
// //                             <option>Hire Talent — Local Recruitment</option>
// //                             <option>Hire Talent — Overseas Recruitment</option>
// //                             <option>Mass Recruitment Campaign</option>
// //                             <option>Domestic Staffing (Maids, Drivers, etc.)</option>
// //                             <option>General Enquiry</option>
// //                           </select>
// //                         </SelectWrap>
// //                       </div>

// //                       <div>
// //                         <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">Industry</label>
// //                         <SelectWrap>
// //                           <select name="industry" value={form.industry} onChange={handleChange} className="select-field">
// //                             <option value="">Select your industry…</option>
// //                             <option>Construction & Engineering</option>
// //                             <option>Hospitality & Food Service</option>
// //                             <option>Healthcare & Elderly Care</option>
// //                             <option>Security & Facilities</option>
// //                             <option>Logistics & Warehousing</option>
// //                             <option>Retail & Customer Service</option>
// //                             <option>Domestic Services</option>
// //                             <option>Oil & Gas</option>
// //                             <option>Other</option>
// //                           </select>
// //                         </SelectWrap>
// //                       </div>

// //                       <div>
// //                         <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wide">
// //                           Message / Requirements <span className="text-[#e62224]">*</span>
// //                         </label>
// //                         <textarea name="message" value={form.message} onChange={handleChange}
// //                           rows={5} placeholder="Describe your roles, headcount, timeline, preferred source countries…"
// //                           className="input-field resize-none" />
// //                       </div>

// //                       <div className="flex items-start gap-3">
// //                         <input type="checkbox" name="agreed" checked={form.agreed} onChange={handleChange}
// //                           className="mt-0.5 w-4 h-4 cursor-pointer accent-[#154895]" />
// //                         <label className="text-sm text-gray-500 cursor-pointer leading-relaxed">
// //                           I agree to the{" "}
// //                           <span className="text-[#154895] font-semibold hover:underline cursor-pointer">Privacy Policy</span>
// //                           {" "}and{" "}
// //                           <span className="text-[#154895] font-semibold hover:underline cursor-pointer">Terms of Service</span>
// //                         </label>
// //                       </div>

// //                       <motion.button
// //                         whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
// //                         onClick={handleSubmit} disabled={submitting}
// //                         className="w-full relative overflow-hidden bg-[#154895] text-white rounded-2xl px-8 py-4 font-bold flex items-center justify-center gap-2.5 hover:bg-[#0d2f6b] transition-colors duration-200 disabled:opacity-70 shadow-xl shadow-[#154895]/25"
// //                       >
// //                         <AnimatePresence mode="wait">
// //                           {submitting ? (
// //                             <motion.div key="spin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
// //                               className="flex items-center gap-2.5">
// //                               <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
// //                                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
// //                                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
// //                               </svg>
// //                               Sending…
// //                             </motion.div>
// //                           ) : (
// //                             <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
// //                               className="flex items-center gap-2.5">
// //                               <Send className="w-4 h-4 text-white/80" />
// //                               Send Message — Get a Reply in 24h
// //                             </motion.div>
// //                           )}
// //                         </AnimatePresence>
// //                         {/* Shimmer sweep */}
// //                         <motion.div
// //                           className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 pointer-events-none"
// //                           initial={{ x: "-100%" }} animate={{ x: "200%" }}
// //                           transition={{ repeat: Infinity, duration: 2.8, ease: "linear", repeatDelay: 1 }}
// //                         />
// //                       </motion.button>
// //                     </div>
// //                   </motion.div>
// //                 )}
// //               </AnimatePresence>
// //             </motion.div>

// //             {/* INFO CARDS — 2 cols */}
// //             <div className="lg:col-span-2 space-y-4">
// //               {[
// //                 { icon: Phone, accent: "#154895", lightBg: "#eef4ff", label: "Call Us", value: "+974 4443 4386", sub: "Sun–Thu, 8am–6pm", href: "tel:+97444434386" },
// //                 { icon: Mail, accent: "#e62224", lightBg: "#fff0f0", label: "Business Email", value: "business@asliyarecruitment.com", sub: "We reply within 24 hours", href: "mailto:business@asliyarecruitment.com" },
// //                 { icon: Mail, accent: "#154895", lightBg: "#eef4ff", label: "General Enquiries", value: "info@asliyarecruitment.com", sub: "For general questions & info", href: "mailto:info@asliyarecruitment.com" },
// //                 { icon: MapPin, accent: "#e62224", lightBg: "#fff0f0", label: "Visit Us", value: "Muntaza Trading Center, Office 3, Floor 6", sub: "Al Muntazah Hiteen St, Doha · P.O. Box 1414", href: "#office" },
// //                 { icon: Clock, accent: "#154895", lightBg: "#eef4ff", label: "Business Hours", value: "Sun–Thu: 8:00am – 6:00pm", sub: "Fri–Sat: Closed", href: null },
// //               ].map(({ icon: Icon, accent, lightBg, label, value, sub, href }, i) => (
// //                 <motion.div key={label}
// //                   initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
// //                   viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: i * 0.08 }}
// //                   className="glass-card glass-card-hover rounded-2xl p-5 flex items-start gap-4 group"
// //                   onClick={() => href && window.open(href, href.startsWith("http") ? "_blank" : "_self")}
// //                   style={{ cursor: href ? "pointer" : "default" }}
// //                 >
// //                   <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
// //                     style={{ background: lightBg }}>
// //                     <Icon className="w-5 h-5" style={{ color: accent }} />
// //                   </div>
// //                   <div className="min-w-0">
// //                     <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: accent }}>{label}</p>
// //                     <p className="font-bold text-gray-900 text-sm leading-snug break-all">{value}</p>
// //                     <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
// //                   </div>
// //                 </motion.div>
// //               ))}

// //               {/* Socials */}
// //               <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
// //                 viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: 0.5 }}
// //                 className="pt-2">
// //                 <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Follow Us</p>
// //                 <div className="flex gap-2">
// //                   {[Linkedin, Facebook, Instagram].map((Icon, i) => (
// //                     <motion.button key={i} whileHover={{ scale: 1.12, y: -2 }} whileTap={{ scale: 0.95 }}
// //                       className="group w-10 h-10 glass-card rounded-xl flex items-center justify-center transition-all duration-300 hover:!bg-[#154895] hover:border-[#154895]">
// //                       <Icon className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors duration-300" />
// //                     </motion.button>
// //                   ))}
// //                 </div>
// //               </motion.div>
// //             </div>
// //           </div>
// //         </Container>
// //       </section>

// //       {/* ── 3. COMPLIANCE TRUST BAR ──────────────────────────────────────── */}
// //       <section className="bg-white border-y border-gray-100 py-6">
// //         <Container>
// //           <div className="flex flex-wrap items-center justify-center gap-8">
// //             {[
// //               { icon: Shield, text: "Ministry of Labor Qatar — License #618" },
// //               { icon: Star,   text: "Supreme Committee Approved · FIFA Standard" },
// //               { icon: CheckCircle, text: "Qatar Labor Law Compliant" },
// //               { icon: Users,  text: "20,000+ Workers Deployed" },
// //             ].map(({ icon: Icon, text }, i) => (
// //               <motion.div key={text}
// //                 initial={{ opacity: 0, y: -8 }} whileInView={{ opacity: 1, y: 0 }}
// //                 viewport={{ once: true }} transition={{ delay: i * 0.07, duration: 0.4 }}
// //                 className="flex items-center gap-2 text-sm font-semibold text-gray-600">
// //                 <Icon size={15} className="text-[#154895]" />
// //                 {text}
// //               </motion.div>
// //             ))}
// //           </div>
// //         </Container>
// //       </section>

// //       {/* ── 4. OFFICE CARD ───────────────────────────────────────────────── */}
// //       {/* <section id="office" className="py-24" style={{ background: "#f4f8ff" }}>
// //         <Container>
// //           <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }} transition={{ duration: 0.65, ease }}
// //             className="text-center mb-12">
// //             <p className="text-sm font-bold text-[#e62224] uppercase tracking-widest mb-3">Our Office</p>
// //             <h2 className="text-4xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
// //               Based in the Heart of Doha
// //             </h2>
// //           </motion.div>

// //           <div className="max-w-lg mx-auto">
// //             <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
// //               viewport={{ once: true }} transition={{ duration: 0.65, ease }}
// //               className="glass-card glass-card-hover rounded-3xl p-8 relative overflow-hidden">
           
// //               <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
// //                 style={{ background: "linear-gradient(90deg, #154895, #e62224)" }} />

// //               <div className="flex items-center justify-between mb-5">
// //                 <span className="text-3xl">🇶🇦</span>
// //                 <span className="bg-[#154895] text-white text-xs font-bold rounded-full px-3 py-1.5">
// //                   Headquarters
// //                 </span>
// //               </div>
// //               <h3 className="font-black text-gray-900 text-xl mb-1">Doha, Qatar</h3>
// //               <p className="text-sm font-semibold text-[#154895] mb-3">Asliya Manpower Supply W.L.L</p>
// //               <p className="text-sm text-gray-500 leading-relaxed mb-4">
// //                 Muntaza Trading Center, Office 3, Floor 6, Building 1,<br />
// //                 Al Muntazah Hiteen St, Rawdat Al Khail St, Doha<br />
// //                 P.O. Box 1414
// //               </p>
// //               <div className="flex items-center gap-2 mb-6">
// //                 <Phone className="w-4 h-4 text-[#154895]" />
// //                 <a href="tel:+97444434386" className="text-sm font-bold text-gray-800 hover:text-[#154895] transition-colors">
// //                   +974 4443 4386
// //                 </a>
// //               </div>
// //               <a href="https://maps.google.com/?q=Muntaza+Trading+Center+Doha+Qatar"
// //                 target="_blank" rel="noopener noreferrer"
// //                 className="w-full bg-[#154895] text-white font-bold rounded-2xl py-3.5 flex items-center justify-center gap-2 hover:bg-[#0d2f6b] transition-colors duration-200 text-sm shadow-lg shadow-[#154895]/20">
// //                 <MapPin className="w-4 h-4" /> Get Directions
// //               </a>
// //             </motion.div>
// //           </div>
// //         </Container>
// //       </section> */}
// //       <section id="office" className="py-24" style={{ background: "#f4f8ff" }}>
// //   <Container>
// //     <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
// //       viewport={{ once: true }} transition={{ duration: 0.65, ease }}
// //       className="text-center mb-12">
// //       <p className="text-sm font-bold text-[#e62224] uppercase tracking-widest mb-3">Our Office</p>
// //       <h2 className="text-4xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
// //         Based in the Heart of Doha
// //       </h2>
// //     </motion.div>

// //     <div className="max-w-lg mx-auto">
// //       <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
// //         viewport={{ once: true }} transition={{ duration: 0.65, ease }}
// //         className="glass-card glass-card-hover rounded-3xl p-8 relative overflow-hidden">
// //         {/* Top stripe */}
// //         <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl"
// //           style={{ background: "linear-gradient(90deg, #154895, #e62224)" }} />

// //         <div className="flex items-center justify-between mb-5">
// //           <span className="text-3xl">🇶🇦</span>
// //           <span className="bg-[#154895] text-white text-xs font-bold rounded-full px-3 py-1.5">
// //             Headquarters
// //           </span>
// //         </div>
// //         <h3 className="font-black text-gray-900 text-xl mb-1">Doha, Qatar</h3>
// //         <p className="text-sm font-semibold text-[#154895] mb-3">Asliya Manpower Supply W.L.L</p>
// //         <p className="text-sm text-gray-500 leading-relaxed mb-4">
// //           Muntaza Trading Center, Office 3, Floor 6, Building 1,<br />
// //           Al Muntazah Hiteen St, Rawdat Al Khail St, Doha<br />
// //           P.O. Box 1414
// //         </p>
// //         <div className="flex items-center gap-2 mb-6">
// //           <Phone className="w-4 h-4 text-[#154895]" />
// //           <a href="tel:+97444434386" className="text-sm font-bold text-gray-800 hover:text-[#154895] transition-colors">
// //             +974 4443 4386
// //           </a>
// //         </div>
// //         <a href="https://maps.google.com/?q=Muntaaza+Trading+Doha+Qatar"
// //           target="_blank" rel="noopener noreferrer"
// //           className="w-full bg-[#154895] text-white font-bold rounded-2xl py-3.5 flex items-center justify-center gap-2 hover:bg-[#0d2f6b] transition-colors duration-200 text-sm shadow-lg shadow-[#154895]/20">
// //           <MapPin className="w-4 h-4" /> Get Directions
// //         </a>
// //       </motion.div>
// //     </div>
// //   </Container>
// // </section>

// //       {/* ── 5. MAP PLACEHOLDER ───────────────────────────────────────────── */}
// //       {/* <section className="bg-white py-0">
// //         <div className="h-80 relative overflow-hidden"
// //           style={{ background: "linear-gradient(135deg, #eef4ff 0%, #e8eef8 100%)" }}>
       
// //           <div className="absolute inset-0 opacity-[0.06]"
// //             style={{
// //               backgroundImage: "linear-gradient(#154895 1px, transparent 1px), linear-gradient(90deg, #154895 1px, transparent 1px)",
// //               backgroundSize: "40px 40px",
// //             }} />
// //           <div className="absolute inset-0 opacity-[0.04]"
// //             style={{ backgroundImage: "radial-gradient(circle, #e62224 2px, transparent 2px)", backgroundSize: "80px 80px" }} />

// //           <div className="absolute inset-0 flex items-center justify-center">
// //             <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
// //               viewport={{ once: true }} transition={{ duration: 0.55, ease }}
// //               className="glass-card rounded-2xl p-6 text-center w-80 shadow-xl">
// //               <div className="w-11 h-11 bg-[#eef4ff] rounded-xl flex items-center justify-center mx-auto mb-3">
// //                 <MapPin className="w-5 h-5 text-[#154895]" />
// //               </div>
// //               <p className="font-black text-gray-900">Asliya Manpower Supply W.L.L</p>
// //               <p className="text-sm text-gray-500 mt-1">Muntaza Trading Center, Office 3, Floor 6</p>
// //               <p className="text-xs text-gray-400 mt-0.5">Al Muntazah Hiteen St, Doha, Qatar</p>
// //               <a href="https://maps.google.com/?q=Muntaza+Trading+Center+Doha+Qatar"
// //                 target="_blank" rel="noopener noreferrer"
// //                 className="mt-3 inline-block text-[#154895] font-bold text-sm hover:underline underline-offset-4">
// //                 Open in Google Maps →
// //               </a>
// //             </motion.div>
// //           </div>
// //         </div>
// //       </section> */}
// // <section className="bg-white py-0">
// //   <div className="h-80 relative overflow-hidden"
// //     style={{ background: "linear-gradient(135deg, #eef4ff 0%, #e8eef8 100%)" }}>
// //     {/* Grid lines */}
// //     <div className="absolute inset-0 opacity-[0.06]"
// //       style={{
// //         backgroundImage: "linear-gradient(#154895 1px, transparent 1px), linear-gradient(90deg, #154895 1px, transparent 1px)",
// //         backgroundSize: "40px 40px",
// //       }} />
// //     <div className="absolute inset-0 opacity-[0.04]"
// //       style={{ backgroundImage: "radial-gradient(circle, #e62224 2px, transparent 2px)", backgroundSize: "80px 80px" }} />

// //     <div className="absolute inset-0 flex items-center justify-center">
// //       <motion.div initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }}
// //         viewport={{ once: true }} transition={{ duration: 0.55, ease }}
// //         className="glass-card rounded-2xl p-6 text-center w-80 shadow-xl">
// //         <div className="w-11 h-11 bg-[#eef4ff] rounded-xl flex items-center justify-center mx-auto mb-3">
// //           <MapPin className="w-5 h-5 text-[#154895]" />
// //         </div>
// //         <p className="font-black text-gray-900">Asliya Manpower Supply W.L.L</p>
// //         <p className="text-sm text-gray-500 mt-1">Muntaza Trading Center, Office 3, Floor 6, Building 1</p>
// //         <p className="text-xs text-gray-400 mt-0.5">Al Muntazah Hiteen St, Rawdat Al Khail St, Doha, Qatar</p>
// //         <a href="https://maps.google.com/?q=Muntaaza+Trading+Doha+Qatar"
// //           target="_blank" rel="noopener noreferrer"
// //           className="mt-3 inline-block text-[#154895] font-bold text-sm hover:underline underline-offset-4">
// //           Open in Google Maps →
// //         </a>
// //       </motion.div>
// //     </div>
// //   </div>
// // </section>

// //       {/* ── 6. QUICK CALL BAND ───────────────────────────────────────────── */}
// //       <section className="py-14" style={{ background: "#154895" }}>
// //         <Container>
// //           <div className="flex flex-col md:flex-row items-center justify-between gap-6">
// //             <div>
// //               <h3 className="text-2xl font-black text-white">Prefer to Talk? Call Us Now.</h3>
// //               <p className="text-white/60 text-sm mt-1">Our recruiters are available Sun–Thu 8am–6pm. Response within 24 hours.</p>
// //             </div>
// //             <div className="flex flex-wrap gap-3">
// //               <motion.a href="tel:+97444434386"
// //                 whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
// //                 className="bg-white text-[#154895] font-bold rounded-2xl px-6 py-3.5 flex items-center gap-2 hover:bg-gray-50 transition-colors shadow-lg">
// //                 <Phone className="w-4 h-4" /> +974 4443 4386
// //               </motion.a>
// //               <motion.a href="mailto:business@asliyarecruitment.com"
// //                 whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
// //                 className="bg-white/10 border border-white/25 text-white font-bold rounded-2xl px-6 py-3.5 flex items-center gap-2 hover:bg-white/20 transition-colors">
// //                 <Mail className="w-4 h-4" /> Email Us
// //               </motion.a>
// //             </div>
// //           </div>
// //         </Container>
// //       </section>

// //       {/* ── 7. FAQ ───────────────────────────────────────────────────────── */}
// //       <section className="py-28" style={{ background: "#f4f8ff" }}>
// //         <Container>
// //           <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }} transition={{ duration: 0.65, ease }}
// //             className="text-center mb-14">
// //             <p className="text-sm font-bold text-[#e62224] uppercase tracking-widest mb-3">Quick Answers</p>
// //             <h2 className="text-4xl font-black text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
// //               Common Questions
// //             </h2>
// //           </motion.div>

// //           <div className="max-w-3xl mx-auto space-y-3">
// //             {FAQS.map((faq, i) => {
// //               const isOpen = openFaq === i
// //               return (
// //                 <motion.div key={i}
// //                   custom={i * 0.08} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
// //                   className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? "ring-1 ring-[#154895]/20" : ""}`}>
// //                   <button onClick={() => setOpenFaq(isOpen ? null : i)}
// //                     className="w-full flex items-start gap-4 p-6 text-left cursor-pointer">
// //                     <span className="font-bold text-gray-900 flex-1 text-sm leading-relaxed">{faq.q}</span>
// //                     <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors duration-300 ${
// //                       isOpen ? "bg-[#154895] text-white" : "bg-gray-100 text-gray-500"
// //                     }`}>
// //                       {isOpen ? <Minus className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
// //                     </div>
// //                   </button>
// //                   <AnimatePresence>
// //                     {isOpen && (
// //                       <motion.div
// //                         initial={{ height: 0, opacity: 0 }}
// //                         animate={{ height: "auto", opacity: 1 }}
// //                         exit={{ height: 0, opacity: 0 }}
// //                         transition={{ duration: 0.3, ease }}
// //                         className="overflow-hidden">
// //                         <div className="px-6 pb-6 border-t border-gray-100/80 pt-4">
// //                           <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
// //                         </div>
// //                       </motion.div>
// //                     )}
// //                   </AnimatePresence>
// //                 </motion.div>
// //               )
// //             })}
// //           </div>
// //         </Container>
// //       </section>

// //       {/* ── 8. CTA BANNER ───────────────────────────────────────────────── */}
// //       <section className="py-20 bg-white">
// //         <Container>
// //           <motion.div
// //             initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
// //             viewport={{ once: true }} transition={{ duration: 0.75, ease }}
// //             className="relative rounded-3xl overflow-hidden px-8 py-16 md:p-20 text-center"
// //             style={{ background: "linear-gradient(135deg, #154895 0%, #0d2f6b 60%, #0a1e4a 100%)" }}>

// //             {/* Blobs */}
// //             <div className="absolute inset-0 pointer-events-none overflow-hidden">
// //               <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full blur-3xl opacity-[.08]" style={{ background: "#fff" }} />
// //               <div className="absolute -bottom-16 -right-16 w-80 h-80 rounded-full blur-3xl opacity-[.09]" style={{ background: "#e62224" }} />
// //               <div className="absolute inset-0 opacity-[0.04]"
// //                 style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
// //             </div>

// //             <div className="relative z-10 max-w-2xl mx-auto">
// //               <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-8">
// //                 <span className="w-2 h-2 bg-[#e62224] rounded-full animate-pulse" />
// //                 <span className="text-white/90 text-sm font-semibold">Stop Recruiting Slowly. Start Hiring Smart.</span>
// //               </div>

// //               <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-5"
// //                 style={{ fontFamily: "'Playfair Display', serif" }}>
// //                 Ready to Grow Your Workforce?
// //               </h2>
// //               <p className="text-white/65 text-lg leading-relaxed mb-10">
// //                 From 10 hires to 4,000 workers — Asliya delivers in 25–30 days. We've done this 20,000+ times. Your competitors are already with us.
// //               </p>

// //               <div className="flex flex-wrap gap-4 justify-center">
// //                 <motion.a href="tel:+97444434386"
// //                   whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
// //                   className="bg-white text-[#154895] font-bold px-8 py-4 rounded-2xl flex items-center gap-2.5 shadow-2xl shadow-black/20 hover:shadow-black/30 transition-shadow duration-300">
// //                   <Phone size={18} /> Call +974 4443 4386
// //                 </motion.a>
// //                 <motion.a href="mailto:business@asliyarecruitment.com"
// //                   whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }}
// //                   className="bg-white/10 backdrop-blur-sm text-white font-bold px-8 py-4 rounded-2xl border border-white/25 hover:bg-white/20 transition-colors duration-300">
// //                   business@asliyarecruitment.com
// //                 </motion.a>
// //               </div>
// //               <p className="mt-8 text-white/30 text-sm">Free consultation · No commitment · Doha, Qatar · P.O. Box 1414</p>
// //             </div>
// //           </motion.div>
// //         </Container>
// //       </section>

// //       <Footer />
// //     </div>
// //   )
// // }

// import { useState } from "react";
// import { motion, AnimatePresence, MotionConfig } from "framer-motion";
// import {
//   Phone, Mail, MapPin, Send, Check, ChevronDown, Plus, Minus,
//   Linkedin, Facebook, Instagram, Clock, Shield, Award, CheckCircle,
// } from "lucide-react";
// import Navbar from "../components/layout/Navbar";
// import Footer from "../components/layout/Footer";
// import Container from "../components/ui/Container";
// import api from "../Axios/Axios";

// /* ─── Brand palette (from the Star House logo — same as every other page) ─── */
// const C = {
//   navy: "#0d2a56",
//   navyDark: "#081a38",
//   royal: "#1d4fa0",
//   gold: "#d1a125",
//   goldLight: "#eccd76",
//   mist: "#f3f6fb",
// };

// /* TODO: replace every value below with Star House's real details */
// const CONTACT = {
//   phoneLabel: "+965 5098 7778",
//   phoneHref: "tel:+96550987778",
//   businessEmail: "starhouserecuitment@gmail.com",
//   generalEmail: "starhouserecuitment@gmail.com",
//   addressLine1: "Building name, Floor, Office",
//   addressLine2: "Street, Hawalli, Kuwait",
//   poBox: "P.O. Box 0000",
//   hours: "Sun–Thu: 8:00am – 6:00pm",
//   hoursOff: "Fri–Sat: Closed",
//   // Used by "Get directions" / "Open in Google Maps"
//   mapsQuery: "Street+171,+Al+Kuwayt,+Kuwait",
//   // Real embedded map. For an exact pin: Google Maps → Share → Embed a map → paste the src="..." URL here.
//   mapsEmbed: "https://www.google.com/maps?q=Street+171,+Al+Kuwayt,+Kuwait&z=15&output=embed",
// };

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
// const lineReveal = {
//   hidden: { y: "105%" },
//   visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
// };

// const btnBase =
//   "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-7 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
// const Sheen = () => (
//   <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
// );

// /* ─── Animated outline star from the logo ─── */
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

// const inputCls = (error) =>
//   `w-full rounded-md border bg-white px-4 py-3 text-[15px] text-slate-900 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#1d4fa0] focus:ring-4 focus:ring-[#1d4fa0]/15 ${
//     error ? "border-red-500" : "border-slate-300 hover:border-slate-400"
//   }`;

// function Field({ id, label, required, error, children }) {
//   return (
//     <div>
//       <label htmlFor={id} className="mb-1.5 block text-[14px] font-semibold" style={{ color: C.navy }}>
//         {label}
//         {required && <span aria-hidden="true" className="text-red-600"> *</span>}
//       </label>
//       {children}
//       {error && <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p>}
//     </div>
//   );
// }

// function SelectWrap({ children }) {
//   return (
//     <div className="relative">
//       {children}
//       <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
//     </div>
//   );
// }

// /* ═══════════════════════════════
//    FAQ data
// ═══════════════════════════════ */
// const FAQS = [
//   {
//     q: "What information should I prepare before contacting you?",
//     a: "For employers, have your job requirements, headcount, preferred countries and target start date ready. For job seekers, an updated CV and your preferred role or destination country helps us assist you faster.",
//   },
//   {
//     q: "How quickly will you respond to my enquiry?",
//     a: `We aim to respond to all enquiries within 24 business hours. For urgent manpower needs, call us directly at ${CONTACT.phoneLabel}, our team is available ${CONTACT.hours}.`,
//   },
//   {
//     q: "Can I visit your office without an appointment?",
//     a: "Walk-ins are welcome during business hours. Scheduling an appointment in advance ensures a dedicated consultant is available to give you their full attention.",
//   },
//   {
//     q: "Which countries do you source workers from?",
//     a: "We source from 28+ countries across Asia, Africa, Europe and the Middle East, including India, the Philippines, Pakistan, Nepal, Bangladesh, Ghana, Kenya and Nigeria.",
//   },
//   {
//     q: "Is there a fee for job seekers?",
//     a: "No. Our recruitment services are completely free for job seekers. We are compensated by the hiring employers, never by candidates.",
//   },
//   {
//     q: "How do I submit a CV or manpower request?",
//     a: `You can use the contact form on this page, email us at ${CONTACT.generalEmail}, or call ${CONTACT.phoneLabel}. For bulk hiring enquiries, include your required headcount, roles and timeline.`,
//   },
// ];

// const infoCards = [
//   { icon: Phone, label: "Call us", value: CONTACT.phoneLabel, sub: CONTACT.hours, href: CONTACT.phoneHref },
//   { icon: Mail, label: "Business email", value: CONTACT.businessEmail, sub: "We reply within 24 hours", href: `mailto:${CONTACT.businessEmail}` },
//   { icon: Mail, label: "General enquiries", value: CONTACT.generalEmail, sub: "For general questions and info", href: `mailto:${CONTACT.generalEmail}` },
//   { icon: MapPin, label: "Visit us", value: `${CONTACT.addressLine1}, ${CONTACT.addressLine2}`, sub: CONTACT.poBox, href: "#office" },
//   { icon: Clock, label: "Business hours", value: CONTACT.hours, sub: CONTACT.hoursOff, href: null },
// ];

// const trust = [
//   { icon: Shield, text: "Licensed Manpower Recruitment Agency" },
//   { icon: Award, text: "ISO 9001 Certified" },
//   { icon: CheckCircle, text: "Kuwait Labor Law Compliant" },
// ];

// const EMPTY = {
//   fullName: "", company: "", email: "", phone: "",
//   enquiryType: "", industry: "", message: "", agreed: false,
// };

// /* ═══════════════════════════════
//    1. HERO
// ═══════════════════════════════ */
// function Hero() {
//   return (
//     <section className="relative overflow-hidden pt-28 pb-20 sm:pb-24" style={{ background: C.navyDark }}>
//       <StarOutline className="pointer-events-none absolute -right-[14%] top-1/2 w-[680px] -translate-y-1/2 opacity-[0.12]" />
//       <Container className="relative z-10">
//         <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
//           <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="mb-10 flex items-center gap-2 text-[13.5px] text-slate-400">
//             <a href="/" className="transition-colors hover:text-white">Home</a>
//             <span aria-hidden="true">/</span>
//             <span className="text-white">Contact us</span>
//           </motion.nav>

//           <motion.div
//             variants={fadeUp}
//             className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2"
//           >
//             <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ background: C.gold }} />
//             <span className="text-[14px] font-semibold text-white/90">Response within 24 hours, always</span>
//           </motion.div>

//           <h1 className="font-display max-w-[18ch] text-white font-semibold tracking-[-0.02em] leading-[1.05] text-[40px] sm:text-[58px] xl:text-[66px]">
//             {["Get in touch", "with our team"].map((t) => (
//               <span key={t} className="block overflow-hidden pb-[0.1em]">
//                 <motion.span className="block" variants={lineReveal}>{t}</motion.span>
//               </span>
//             ))}
//           </h1>

//           <motion.p variants={fadeUp} className="mt-6 max-w-[54ch] text-[17px] leading-[1.7] text-slate-300">
//             Whether you need to hire talent or scale your workforce, we're ready to help and will
//             respond within 24 hours.
//           </motion.p>

//           <motion.div variants={stagger(0.08)} className="mt-9 flex flex-wrap gap-3">
//             {[
//               { icon: Phone, text: CONTACT.phoneLabel, href: CONTACT.phoneHref },
//               { icon: Mail, text: CONTACT.businessEmail, href: `mailto:${CONTACT.businessEmail}` },
//               { icon: MapPin, text: CONTACT.addressLine2, href: "#office" },
//             ].map(({ icon: Icon, text, href }) => (
//               <motion.a
//                 key={text}
//                 variants={fadeUp}
//                 href={href}
//                 className="flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-white/15"
//               >
//                 <Icon size={15} style={{ color: C.gold }} />
//                 {text}
//               </motion.a>
//             ))}
//           </motion.div>
//         </motion.div>
//       </Container>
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
//    2. FORM + INFO
// ═══════════════════════════════ */
// function ContactForm() {
//   const [form, setForm] = useState(EMPTY);
//   const [errors, setErrors] = useState({});
//   const [status, setStatus] = useState("idle"); // idle | sending | success
//   const [submitError, setSubmitError] = useState("");

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
//     setErrors((er) => ({ ...er, [name]: undefined }));
//   };

//   const validate = () => {
//     const er = {};
//     if (!form.fullName.trim()) er.fullName = "Enter your name.";
//     if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Enter a valid email address.";
//     if (!form.message.trim()) er.message = "Tell us what you need.";
//     if (!form.agreed) er.agreed = "Please accept the policy to continue.";
//     setErrors(er);
//     return Object.keys(er).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validate()) return;
//     setSubmitError("");
//     setStatus("sending");
//     try {
//       const { data } = await api.post("/enquiry", { type: "contact", ...form });
//       if (data.success) {
//         setStatus("success");
//       } else {
//         setSubmitError(data.message || "Something went wrong. Please try again.");
//         setStatus("idle");
//       }
//     } catch (err) {
//       console.error(err);
//       setSubmitError("Failed to send. Check your connection and try again.");
//       setStatus("idle");
//     }
//   };

//   const handleReset = () => {
//     setForm(EMPTY);
//     setErrors({});
//     setStatus("idle");
//   };

//   return (
//     <motion.div
//       variants={fadeUp}
//       initial="hidden"
//       whileInView="visible"
//       viewport={VIEW}
//       className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(13,42,86,0.25)]"
//     >
//       <div className="h-[3px]" style={{ background: C.gold }} />
//       <div className="p-7 sm:p-10">
//         <AnimatePresence mode="wait">
//           {status === "success" ? (
//             <motion.div
//               key="success"
//               role="status"
//               initial={{ opacity: 0, y: 12 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, ease: EASE }}
//               className="py-12 text-center"
//             >
//               <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ background: C.navy }}>
//                 <Check size={28} strokeWidth={2.5} color={C.goldLight} />
//               </span>
//               <h3 className="font-display mt-6 text-[30px] font-semibold" style={{ color: C.navy }}>Message sent</h3>
//               <p className="mx-auto mt-3 max-w-[38ch] text-[15.5px] leading-relaxed text-slate-600">
//                 Our team will contact you within 24 hours with a tailored recruitment plan.
//               </p>
//               <button
//                 type="button"
//                 onClick={handleReset}
//                 className={`${btnBase} mt-8 border border-slate-300 hover:border-[#0d2a56] hover:bg-[#f3f6fb] focus-visible:outline-[#1d4fa0]`}
//                 style={{ color: C.navy }}
//               >
//                 Send another message
//               </button>
//             </motion.div>
//           ) : (
//             <motion.form key="form" onSubmit={handleSubmit} noValidate exit={{ opacity: 0 }}>
//               <h3 className="font-display text-[28px] sm:text-[32px] font-semibold leading-tight" style={{ color: C.navy }}>
//                 Send us a message
//               </h3>
//               <p className="mt-2 text-[15px] text-slate-600">
//                 Free consultation, a reply within 24 hours and no obligation.
//               </p>

//               <div className="mt-8 grid gap-5 sm:grid-cols-2">
//                 <Field id="fullName" label="Full name" required error={errors.fullName}>
//                   <input
//                     id="fullName" name="fullName" type="text" autoComplete="name"
//                     value={form.fullName} onChange={handleChange} placeholder="Your full name"
//                     aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined}
//                     className={inputCls(errors.fullName)}
//                   />
//                 </Field>
//                 <Field id="company" label="Company name">
//                   <input
//                     id="company" name="company" type="text" autoComplete="organization"
//                     value={form.company} onChange={handleChange} placeholder="Your company"
//                     className={inputCls()}
//                   />
//                 </Field>
//                 <Field id="email" label="Email address" required error={errors.email}>
//                   <input
//                     id="email" name="email" type="email" autoComplete="email"
//                     value={form.email} onChange={handleChange} placeholder="you@company.com"
//                     aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
//                     className={inputCls(errors.email)}
//                   />
//                 </Field>
//                 <Field id="phone" label="Phone / WhatsApp">
//                   <input
//                     id="phone" name="phone" type="tel" autoComplete="tel"
//                     value={form.phone} onChange={handleChange} placeholder="+965 ..."
//                     className={inputCls()}
//                   />
//                 </Field>

//                 <Field id="enquiryType" label="Enquiry type">
//                   <SelectWrap>
//                     <select id="enquiryType" name="enquiryType" value={form.enquiryType} onChange={handleChange} className={`${inputCls()} cursor-pointer appearance-none pr-10`}>
//                       <option value="">Select enquiry type…</option>
//                       <option>Hire talent — local recruitment</option>
//                       <option>Hire talent — overseas recruitment</option>
//                       <option>Mass recruitment campaign</option>
//                       <option>Domestic staffing (maids, drivers, etc.)</option>
//                       <option>General enquiry</option>
//                     </select>
//                   </SelectWrap>
//                 </Field>
//                 <Field id="industry" label="Industry">
//                   <SelectWrap>
//                     <select id="industry" name="industry" value={form.industry} onChange={handleChange} className={`${inputCls()} cursor-pointer appearance-none pr-10`}>
//                       <option value="">Select your industry…</option>
//                       <option>Construction & engineering</option>
//                       <option>Hospitality & food service</option>
//                       <option>Healthcare & elderly care</option>
//                       <option>Security & facilities</option>
//                       <option>Logistics & warehousing</option>
//                       <option>Retail & customer service</option>
//                       <option>Domestic services</option>
//                       <option>Oil & gas</option>
//                       <option>Other</option>
//                     </select>
//                   </SelectWrap>
//                 </Field>

//                 <div className="sm:col-span-2">
//                   <Field id="message" label="Message / requirements" required error={errors.message}>
//                     <textarea
//                       id="message" name="message" rows={5}
//                       value={form.message} onChange={handleChange}
//                       placeholder="Describe your roles, headcount, timeline and preferred source countries"
//                       aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
//                       className={`${inputCls(errors.message)} resize-none`}
//                     />
//                   </Field>
//                 </div>
//               </div>

//               <div className="mt-5">
//                 <label className="flex cursor-pointer items-start gap-3">
//                   <input
//                     type="checkbox" name="agreed" checked={form.agreed} onChange={handleChange}
//                     className="mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer accent-[#0d2a56]"
//                   />
//                   <span className="text-[14px] leading-relaxed text-slate-600">
//                     I agree to the <span className="font-semibold underline decoration-dotted" style={{ color: C.royal }}>Privacy Policy</span>{" "}
//                     and <span className="font-semibold underline decoration-dotted" style={{ color: C.royal }}>Terms of Service</span>
//                   </span>
//                 </label>
//                 {errors.agreed && <p className="mt-1.5 pl-7 text-[13px] text-red-600">{errors.agreed}</p>}
//               </div>

//               <AnimatePresence>
//                 {submitError && (
//                   <motion.p
//                     role="alert"
//                     initial={{ opacity: 0, y: -6 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     exit={{ opacity: 0 }}
//                     className="mt-6 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700"
//                   >
//                     {submitError}
//                   </motion.p>
//                 )}
//               </AnimatePresence>

//               <button
//                 type="submit"
//                 disabled={status === "sending"}
//                 className={`${btnBase} mt-7 w-full text-white focus-visible:outline-[#1d4fa0]`}
//                 style={{ background: C.navy }}
//               >
//                 <Sheen />
//                 {status === "sending" ? (
//                   <span className="relative flex items-center gap-3">
//                     <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
//                     Sending your message
//                   </span>
//                 ) : (
//                   <span className="relative flex items-center gap-2">
//                     <Send size={16} />
//                     Send message, get a reply in 24h
//                   </span>
//                 )}
//               </button>
//             </motion.form>
//           )}
//         </AnimatePresence>
//       </div>
//     </motion.div>
//   );
// }

// function InfoCards() {
//   return (
//     <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={VIEW} className="lg:col-span-2">
//       {infoCards.map(({ icon: Icon, label, value, sub, href }) => {
//         const Wrapper = href ? "a" : "div";
//         return (
//           <motion.div key={label} variants={fadeUp}>
//             <Wrapper
//               {...(href ? { href } : {})}
//               className="group flex items-start gap-4 border-t border-slate-200 py-5 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b"
//             >
//               <span
//                 className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md text-[#eccd76] transition-colors duration-300 group-hover:bg-[#d1a125] group-hover:text-[#081a38]"
//                 style={{ background: C.navy }}
//               >
//                 <Icon size={18} color="currentColor" />
//               </span>
//               <div className="min-w-0">
//                 <p className="text-[12.5px] font-bold uppercase tracking-wider" style={{ color: C.royal }}>{label}</p>
//                 <p className="mt-0.5 break-words text-[15.5px] font-semibold leading-snug" style={{ color: C.navy }}>{value}</p>
//                 <p className="mt-0.5 text-[13.5px] text-slate-500">{sub}</p>
//               </div>
//             </Wrapper>
//           </motion.div>
//         );
//       })}

//       <motion.div variants={fadeUp} className="pt-7">
//         <p className="mb-3 text-[12.5px] font-bold uppercase tracking-wider text-slate-400">Follow us</p>
//         <div className="flex gap-2">
//           {[Linkedin, Facebook, Instagram].map((Icon, i) => (
//             <a
//               key={i}
//               href="#"
//               aria-label="Social media"
//               className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2a56] hover:bg-[#0d2a56] hover:text-white"
//             >
//               <Icon size={16} />
//             </a>
//           ))}
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }

// function FormAndInfo() {
//   return (
//     <section className="bg-white py-24 sm:py-28">
//       <Container>
//         <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
//           <div className="lg:col-span-3">
//             <ContactForm />
//           </div>
//           <InfoCards />
//         </div>
//       </Container>
//     </section>
//   );
// }

// function TrustStrip() {
//   return (
//     <section className="border-y border-slate-200 bg-white py-5">
//       <motion.ul
//         variants={stagger(0.08)}
//         initial="hidden"
//         whileInView="visible"
//         viewport={VIEW}
//         className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10 sm:px-8 lg:px-12"
//       >
//         {trust.map(({ icon: Icon, text }) => (
//           <motion.li key={text} variants={fadeUp} className="flex items-center gap-2 text-[14px] font-medium text-slate-600">
//             <Icon size={16} style={{ color: C.gold }} className="flex-shrink-0" />
//             {text}
//           </motion.li>
//         ))}
//       </motion.ul>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    3. OFFICE + REAL MAP
// ═══════════════════════════════ */
// function OfficeAndMap() {
//   return (
//     <section id="office" className="py-24 sm:py-28" style={{ background: C.mist }}>
//       <Container>
//         <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14">
//           {/* Office card */}
//           <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW}>
//             <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Our office</p>
//             <h2 className="font-display mt-3 text-[30px] sm:text-[38px] font-semibold leading-[1.1]" style={{ color: C.navy }}>
//               Based in Kuwait
//             </h2>

//             <div className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
//               <div className="h-[3px]" style={{ background: C.gold }} />
//               <div className="p-7">
//                 <div className="flex items-center justify-between">
//                   <span className="text-[26px]" aria-hidden="true">🇰🇼</span>
//                   <span className="rounded-full px-3 py-1.5 text-[12px] font-bold text-white" style={{ background: C.navy }}>
//                     Headquarters
//                   </span>
//                 </div>
//                 <h3 className="font-display mt-5 text-[22px] font-semibold" style={{ color: C.navy }}>Hawalli, Kuwait</h3>
//                 <p className="mt-1 text-[14px] font-semibold" style={{ color: C.royal }}>Star House Recruitment Company</p>
//                 <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
//                   {CONTACT.addressLine1}<br />
//                   {CONTACT.addressLine2}<br />
//                   {CONTACT.poBox}
//                 </p>
//                 <a href={CONTACT.phoneHref} className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-slate-800 transition-colors hover:text-[#1d4fa0]">
//                   <Phone size={16} style={{ color: C.royal }} />
//                   {CONTACT.phoneLabel}
//                 </a>
//                 <a
//                   href={`https://maps.google.com/?q=${CONTACT.mapsQuery}`}
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className={`${btnBase} mt-6 w-full text-white focus-visible:outline-[#1d4fa0]`}
//                   style={{ background: C.navy }}
//                 >
//                   <Sheen />
//                   <MapPin size={16} className="relative" />
//                   <span className="relative">Get directions</span>
//                 </a>
//               </div>
//             </div>
//           </motion.div>

//           {/* Real Google Map */}
//           <motion.div
//             variants={fadeUp}
//             initial="hidden"
//             whileInView="visible"
//             viewport={VIEW}
//             className="relative min-h-[340px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
//           >
//             <iframe
//               title="Star House Recruitment Company location"
//               src={CONTACT.mapsEmbed}
//               className="absolute inset-0 h-full w-full border-0"
//               loading="lazy"
//               allowFullScreen
//               referrerPolicy="no-referrer-when-downgrade"
//             />
//             <a
//               href={`https://maps.google.com/?q=${CONTACT.mapsQuery}`}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="absolute bottom-4 left-4 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold shadow-md transition-colors hover:bg-slate-50"
//               style={{ color: C.royal }}
//             >
//               Open in Google Maps →
//             </a>
//           </motion.div>
//         </div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    4. QUICK CALL BAND
// ═══════════════════════════════ */
// function QuickCallBand() {
//   return (
//     <section className="py-14" style={{ background: C.navy }}>
//       <Container>
//         <motion.div
//           variants={stagger(0.1)}
//           initial="hidden"
//           whileInView="visible"
//           viewport={VIEW}
//           className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between"
//         >
//           <motion.div variants={fadeUp}>
//             <h3 className="font-display text-[24px] font-semibold text-white">Prefer to talk? Call us now.</h3>
//             <p className="mt-1 text-[14.5px] text-slate-300">
//               Our recruiters are available {CONTACT.hours}. Response within 24 hours.
//             </p>
//           </motion.div>
//           <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
//             <a href={CONTACT.phoneHref} className={`${btnBase} focus-visible:outline-[#eccd76]`} style={{ background: C.gold, color: C.navyDark }}>
//               <Sheen />
//               <Phone size={16} className="relative" />
//               <span className="relative">{CONTACT.phoneLabel}</span>
//             </a>
//             <a href={`mailto:${CONTACT.businessEmail}`} className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}>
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
//    5. FAQ
// ═══════════════════════════════ */
// function FAQ() {
//   const [open, setOpen] = useState(null);
//   return (
//     <section className="bg-white py-24 sm:py-28">
//       <Container>
//         <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
//           <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW} className="lg:sticky lg:top-28 lg:self-start">
//             <motion.p variants={fadeUp} className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>
//               Quick answers
//             </motion.p>
//             <motion.h2 variants={fadeUp} className="font-display mt-3 text-[30px] sm:text-[40px] font-semibold leading-[1.1]" style={{ color: C.navy }}>
//               Common questions
//             </motion.h2>
//           </motion.div>

//           <motion.div variants={stagger(0.06)} initial="hidden" whileInView="visible" viewport={VIEW}>
//             {FAQS.map((faq, i) => {
//               const isOpen = open === i;
//               return (
//                 <motion.div key={faq.q} variants={fadeUp} className="border-t border-slate-200 last:border-b">
//                   <button
//                     type="button"
//                     onClick={() => setOpen(isOpen ? null : i)}
//                     aria-expanded={isOpen}
//                     className="flex w-full items-start gap-4 py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
//                   >
//                     <span className="flex-1 text-[16px] font-semibold" style={{ color: C.navy }}>{faq.q}</span>
//                     <span
//                       className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300"
//                       style={{ background: isOpen ? C.navy : "#f1f5f9", color: isOpen ? C.goldLight : "#64748b" }}
//                     >
//                       {isOpen ? <Minus size={13} /> : <Plus size={13} />}
//                     </span>
//                   </button>
//                   <AnimatePresence initial={false}>
//                     {isOpen && (
//                       <motion.div
//                         initial={{ height: 0, opacity: 0 }}
//                         animate={{ height: "auto", opacity: 1 }}
//                         exit={{ height: 0, opacity: 0 }}
//                         transition={{ duration: 0.3, ease: EASE }}
//                         className="overflow-hidden"
//                       >
//                         <p className="pb-5 text-[15px] leading-relaxed text-slate-600">{faq.a}</p>
//                       </motion.div>
//                     )}
//                   </AnimatePresence>
//                 </motion.div>
//               );
//             })}
//           </motion.div>
//         </div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    6. CTA
// ═══════════════════════════════ */
// function CTABanner() {
//   return (
//     <section className="relative overflow-hidden py-20 sm:py-24" style={{ background: C.navyDark }}>
//       <StarOutline className="pointer-events-none absolute -left-[12%] top-1/2 w-[560px] -translate-y-1/2 opacity-[0.12]" />
//       <Container className="relative z-10">
//         <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW} className="max-w-[640px]">
//           <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2">
//             <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ background: C.gold }} />
//             <span className="text-[14px] font-semibold text-white/90">Stop recruiting slowly. Start hiring smart.</span>
//           </motion.div>
//           <motion.h2 variants={fadeUp} className="font-display text-[34px] sm:text-[48px] font-semibold leading-[1.08] tracking-[-0.015em] text-white">
//             Ready to grow your workforce?
//           </motion.h2>
//           <motion.p variants={fadeUp} className="mt-5 text-[17px] leading-[1.7] text-slate-300">
//             From 10 hires to 4,000 workers, we deliver in 25–30 days. Your competitors are already with us.
//           </motion.p>
//           <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
//             <a href={CONTACT.phoneHref} className={`${btnBase} focus-visible:outline-[#eccd76]`} style={{ background: C.gold, color: C.navyDark }}>
//               <Sheen />
//               <Phone size={16} className="relative" />
//               <span className="relative">Call {CONTACT.phoneLabel}</span>
//             </a>
//             <a href={`mailto:${CONTACT.businessEmail}`} className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}>
//               <Mail size={16} />
//               {CONTACT.businessEmail}
//             </a>
//           </motion.div>
//           <motion.p variants={fadeUp} className="mt-8 text-[14px] text-slate-500">
//             Free consultation · No commitment · Hawalli, Kuwait · {CONTACT.poBox}
//           </motion.p>
//         </motion.div>
//       </Container>
//     </section>
//   );
// }

// /* ═══════════════════════════════
//    PAGE
// ═══════════════════════════════ */
// export default function Contact() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <div className="min-h-screen bg-white font-body antialiased selection:bg-[#d1a125]/30">
//         <Navbar />
//         <main>
//           <Hero />
//           <FormAndInfo />
//           <TrustStrip />
//           <OfficeAndMap />
//           <QuickCallBand />
//           <FAQ />
//           <CTABanner />
//         </main>
//         <Footer />
//         <style>{`
//           @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
//           .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
//           .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
//         `}</style>
//       </div>
//     </MotionConfig>
//   );
// }

import { useState } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import {
  Phone, Mail, MapPin, Send, Check, ChevronDown, Plus, Minus,
  Linkedin, Facebook, Instagram, Clock, Shield, Award, CheckCircle,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Container from "../components/ui/Container";
import api from "../Axios/Axios";

/* ─── Brand palette (from the Star House logo — same as every other page) ─── */
const C = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  gold: "#d1a125",
  goldLight: "#eccd76",
  mist: "#f3f6fb",
};

/* TODO: replace every value below with Star House's real details */
const CONTACT = {
  phoneLabel: "+965 5098 7778",
  phoneHref: "tel:+96550987778",
  businessEmail: "hradams2017@gmail.com",
  generalEmail: "hradams2017@gmail.com",
  addressLine1: "Building name, Floor, Office",
  addressLine2: "Street, Hawalli, Kuwait",
  poBox: "P.O. Box 0000",
  hours: "Sun–Thu: 8:00am – 6:00pm",
  hoursOff: "Fri–Sat: Closed",
  // Used by "Get directions" / "Open in Google Maps"
  mapsQuery: "Street+171,+Al+Kuwayt,+Kuwait",
  // Real embedded map. For an exact pin: Google Maps → Share → Embed a map → paste the src="..." URL here.
  mapsEmbed: "https://www.google.com/maps?q=Street+171,+Al+Kuwayt,+Kuwait&z=15&output=embed",
};

/* ─── Shared spacing / type tokens (edit here to tune the whole page) ─── */
const SECTION_Y = "py-12 sm:py-16 lg:py-16 xl:py-20";
const H2 = "font-display font-semibold leading-[1.12] text-[28px] sm:text-[36px] lg:text-[40px] xl:text-[46px]";
const EYEBROW = "text-[13px] xl:text-[14px] font-bold uppercase tracking-wider";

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

const btnBase =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-3 lg:px-7 lg:py-3.5 xl:px-8 xl:py-4 text-[14px] lg:text-[15px] xl:text-[16px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const Sheen = () => (
  <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
);

/* ─── Animated outline star from the logo ─── */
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

const inputCls = (error) =>
  `w-full rounded-md border bg-white px-4 py-2.5 lg:py-3 text-[15px] xl:text-[16px] text-slate-900 outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#1d4fa0] focus:ring-4 focus:ring-[#1d4fa0]/15 ${
    error ? "border-red-500" : "border-slate-300 hover:border-slate-400"
  }`;

function Field({ id, label, required, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[14px] xl:text-[15px] font-semibold" style={{ color: C.navy }}>
        {label}
        {required && <span aria-hidden="true" className="text-red-600"> *</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-[13px] text-red-600">{error}</p>}
    </div>
  );
}

function SelectWrap({ children }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
    </div>
  );
}

/* ═══════════════════════════════
   FAQ data
═══════════════════════════════ */
const FAQS = [
  {
    q: "What information should I prepare before contacting you?",
    a: "For employers, have your job requirements, headcount, preferred countries and target start date ready. For job seekers, an updated CV and your preferred role or destination country helps us assist you faster.",
  },
  {
    q: "How quickly will you respond to my enquiry?",
    a: `We aim to respond to all enquiries within 24 business hours. For urgent manpower needs, call us directly at ${CONTACT.phoneLabel}, our team is available ${CONTACT.hours}.`,
  },
  {
    q: "Can I visit your office without an appointment?",
    a: "Walk-ins are welcome during business hours. Scheduling an appointment in advance ensures a dedicated consultant is available to give you their full attention.",
  },
  {
    q: "Which countries do you source workers from?",
    a: "We source from 28+ countries across Asia, Africa, Europe and the Middle East, including India, the Philippines, Pakistan, Nepal, Bangladesh, Ghana, Kenya and Nigeria.",
  },
  {
    q: "Is there a fee for job seekers?",
    a: "No. Our recruitment services are completely free for job seekers. We are compensated by the hiring employers, never by candidates.",
  },
  {
    q: "How do I submit a CV or manpower request?",
    a: `You can use the contact form on this page, email us at ${CONTACT.generalEmail}, or call ${CONTACT.phoneLabel}. For bulk hiring enquiries, include your required headcount, roles and timeline.`,
  },
];

const infoCards = [
  { icon: Phone, label: "Call us", value: CONTACT.phoneLabel, sub: CONTACT.hours, href: CONTACT.phoneHref },
  { icon: Mail, label: "Business email", value: CONTACT.businessEmail, sub: "We reply within 24 hours", href: `mailto:${CONTACT.businessEmail}` },
  { icon: Mail, label: "General enquiries", value: CONTACT.generalEmail, sub: "For general questions and info", href: `mailto:${CONTACT.generalEmail}` },
  { icon: MapPin, label: "Visit us", value: `${CONTACT.addressLine1}, ${CONTACT.addressLine2}`, sub: CONTACT.poBox, href: "#office" },
  { icon: Clock, label: "Business hours", value: CONTACT.hours, sub: CONTACT.hoursOff, href: null },
];

const trust = [
  { icon: Shield, text: "Licensed Manpower Recruitment Agency" },
  { icon: Award, text: "ISO 9001 Certified" },
  { icon: CheckCircle, text: "Kuwait Labor Law Compliant" },
];

const EMPTY = {
  fullName: "", company: "", email: "", phone: "",
  enquiryType: "", industry: "", message: "", agreed: false,
};

/* ═══════════════════════════════
   1. HERO
═══════════════════════════════ */
function Hero() {
  return (
    <section
      className="relative overflow-hidden pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16 xl:pt-16 xl:pb-20"
      style={{ background: C.navyDark }}
    >
      <StarOutline className="pointer-events-none absolute -right-[14%] top-1/2 w-[480px] lg:w-[600px] xl:w-[680px] -translate-y-1/2 opacity-[0.12]" />
      <Container className="relative z-10">
        <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
          <motion.nav
            variants={fadeUp}
            aria-label="Breadcrumb"
            className="mb-5 lg:mb-6 flex items-center gap-2 text-[13px] xl:text-[14px] text-slate-400"
          >
            <a href="/" className="transition-colors hover:text-white">Home</a>
            <span aria-hidden="true">/</span>
            <span className="text-white">Contact us</span>
          </motion.nav>

          <motion.div
            variants={fadeUp}
            className="mb-5 lg:mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2"
          >
            <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ background: C.gold }} />
            <span className="text-[13px] xl:text-[14px] font-semibold text-white/90">Response within 24 hours, always</span>
          </motion.div>

          <h1 className="font-display max-w-[18ch] text-white font-semibold tracking-[-0.02em] leading-[1.06] text-[34px] sm:text-[46px] lg:text-[52px] xl:text-[60px]">
            {["Get in touch", "with our team"].map((t) => (
              <span key={t} className="block overflow-hidden pb-[0.1em]">
                <motion.span className="block" variants={lineReveal}>{t}</motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 lg:mt-5 max-w-[54ch] text-[16px] lg:text-[17px] xl:text-[18px] leading-[1.7] text-slate-300"
          >
            Whether you need to hire talent or scale your workforce, we're ready to help and will
            respond within 24 hours.
          </motion.p>

          <motion.div variants={stagger(0.08)} className="mt-7 lg:mt-8 flex flex-wrap gap-3">
            {[
              { icon: Phone, text: CONTACT.phoneLabel, href: CONTACT.phoneHref },
              { icon: Mail, text: CONTACT.businessEmail, href: `mailto:${CONTACT.businessEmail}` },
              { icon: MapPin, text: CONTACT.addressLine2, href: "#office" },
            ].map(({ icon: Icon, text, href }) => (
              <motion.a
                key={text}
                variants={fadeUp}
                href={href}
                className="flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 px-4 py-2 xl:px-5 xl:py-2.5 text-[13.5px] xl:text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-white/15"
              >
                <Icon size={15} style={{ color: C.gold }} />
                {text}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </Container>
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
   2. FORM + INFO
═══════════════════════════════ */
function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success
  const [submitError, setSubmitError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === "checkbox" ? checked : value }));
    setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!form.fullName.trim()) er.fullName = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) er.email = "Enter a valid email address.";
    if (!form.message.trim()) er.message = "Tell us what you need.";
    if (!form.agreed) er.agreed = "Please accept the policy to continue.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitError("");
    setStatus("sending");
    try {
      const { data } = await api.post("/enquiry", { type: "contact", ...form });
      if (data.success) {
        setStatus("success");
      } else {
        setSubmitError(data.message || "Something went wrong. Please try again.");
        setStatus("idle");
      }
    } catch (err) {
      console.error(err);
      setSubmitError("Failed to send. Check your connection and try again.");
      setStatus("idle");
    }
  };

  const handleReset = () => {
    setForm(EMPTY);
    setErrors({});
    setStatus("idle");
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEW}
      className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-[0_20px_50px_-24px_rgba(13,42,86,0.25)]"
    >
      <div className="h-[3px]" style={{ background: C.gold }} />
      <div className="p-6 sm:p-8 lg:p-8 xl:p-10">
        <AnimatePresence mode="wait">
          {status === "success" ? (
            <motion.div
              key="success"
              role="status"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="py-10 text-center"
            >
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full" style={{ background: C.navy }}>
                <Check size={28} strokeWidth={2.5} color={C.goldLight} />
              </span>
              <h3 className="font-display mt-5 text-[28px] xl:text-[32px] font-semibold" style={{ color: C.navy }}>Message sent</h3>
              <p className="mx-auto mt-3 max-w-[38ch] text-[15.5px] xl:text-[16.5px] leading-relaxed text-slate-600">
                Our team will contact you within 24 hours with a tailored recruitment plan.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className={`${btnBase} mt-7 border border-slate-300 hover:border-[#0d2a56] hover:bg-[#f3f6fb] focus-visible:outline-[#1d4fa0]`}
                style={{ color: C.navy }}
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit} noValidate exit={{ opacity: 0 }}>
              <h3 className="font-display text-[26px] sm:text-[30px] xl:text-[34px] font-semibold leading-tight" style={{ color: C.navy }}>
                Send us a message
              </h3>
              <p className="mt-2 text-[15px] xl:text-[16px] text-slate-600">
                Free consultation, a reply within 24 hours and no obligation.
              </p>

              <div className="mt-6 lg:mt-7 grid gap-4 lg:gap-5 sm:grid-cols-2">
                <Field id="fullName" label="Full name" required error={errors.fullName}>
                  <input
                    id="fullName" name="fullName" type="text" autoComplete="name"
                    value={form.fullName} onChange={handleChange} placeholder="Your full name"
                    aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    className={inputCls(errors.fullName)}
                  />
                </Field>
                <Field id="company" label="Company name">
                  <input
                    id="company" name="company" type="text" autoComplete="organization"
                    value={form.company} onChange={handleChange} placeholder="Your company"
                    className={inputCls()}
                  />
                </Field>
                <Field id="email" label="Email address" required error={errors.email}>
                  <input
                    id="email" name="email" type="email" autoComplete="email"
                    value={form.email} onChange={handleChange} placeholder="you@company.com"
                    aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputCls(errors.email)}
                  />
                </Field>
                <Field id="phone" label="Phone / WhatsApp">
                  <input
                    id="phone" name="phone" type="tel" autoComplete="tel"
                    value={form.phone} onChange={handleChange} placeholder="+965 ..."
                    className={inputCls()}
                  />
                </Field>

                <Field id="enquiryType" label="Enquiry type">
                  <SelectWrap>
                    <select id="enquiryType" name="enquiryType" value={form.enquiryType} onChange={handleChange} className={`${inputCls()} cursor-pointer appearance-none pr-10`}>
                      <option value="">Select enquiry type…</option>
                      <option>Hire talent — local recruitment</option>
                      <option>Hire talent — overseas recruitment</option>
                      <option>Mass recruitment campaign</option>
                      <option>Domestic staffing (maids, drivers, etc.)</option>
                      <option>General enquiry</option>
                    </select>
                  </SelectWrap>
                </Field>
                <Field id="industry" label="Industry">
                  <SelectWrap>
                    <select id="industry" name="industry" value={form.industry} onChange={handleChange} className={`${inputCls()} cursor-pointer appearance-none pr-10`}>
                      <option value="">Select your industry…</option>
                      <option>Construction & engineering</option>
                      <option>Hospitality & food service</option>
                      <option>Healthcare & elderly care</option>
                      <option>Security & facilities</option>
                      <option>Logistics & warehousing</option>
                      <option>Retail & customer service</option>
                      <option>Domestic services</option>
                      <option>Oil & gas</option>
                      <option>Other</option>
                    </select>
                  </SelectWrap>
                </Field>

                <div className="sm:col-span-2">
                  <Field id="message" label="Message / requirements" required error={errors.message}>
                    <textarea
                      id="message" name="message" rows={4}
                      value={form.message} onChange={handleChange}
                      placeholder="Describe your roles, headcount, timeline and preferred source countries"
                      aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
                      className={`${inputCls(errors.message)} resize-none`}
                    />
                  </Field>
                </div>
              </div>

              <div className="mt-4 lg:mt-5">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox" name="agreed" checked={form.agreed} onChange={handleChange}
                    className="mt-0.5 h-4 w-4 flex-shrink-0 cursor-pointer accent-[#0d2a56]"
                  />
                  <span className="text-[14px] xl:text-[15px] leading-relaxed text-slate-600">
                    I agree to the <span className="font-semibold underline decoration-dotted" style={{ color: C.royal }}>Privacy Policy</span>{" "}
                    and <span className="font-semibold underline decoration-dotted" style={{ color: C.royal }}>Terms of Service</span>
                  </span>
                </label>
                {errors.agreed && <p className="mt-1.5 pl-7 text-[13px] text-red-600">{errors.agreed}</p>}
              </div>

              <AnimatePresence>
                {submitError && (
                  <motion.p
                    role="alert"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700"
                  >
                    {submitError}
                  </motion.p>
                )}
              </AnimatePresence>

              <button
                type="submit"
                disabled={status === "sending"}
                className={`${btnBase} mt-6 w-full text-white focus-visible:outline-[#1d4fa0]`}
                style={{ background: C.navy }}
              >
                <Sheen />
                {status === "sending" ? (
                  <span className="relative flex items-center gap-3">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Sending your message
                  </span>
                ) : (
                  <span className="relative flex items-center gap-2">
                    <Send size={16} />
                    Send message, get a reply in 24h
                  </span>
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function InfoCards() {
  return (
    <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={VIEW} className="lg:col-span-2">
      {infoCards.map(({ icon: Icon, label, value, sub, href }) => {
        const Wrapper = href ? "a" : "div";
        return (
          <motion.div key={label} variants={fadeUp}>
            <Wrapper
              {...(href ? { href } : {})}
              className="group flex items-start gap-4 border-t border-slate-200 py-4 xl:py-5 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b"
            >
              <span
                className="flex h-10 w-10 xl:h-12 xl:w-12 flex-shrink-0 items-center justify-center rounded-md text-[#eccd76] transition-colors duration-300 group-hover:bg-[#d1a125] group-hover:text-[#081a38]"
                style={{ background: C.navy }}
              >
                <Icon size={18} color="currentColor" />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] xl:text-[13px] font-bold uppercase tracking-wider" style={{ color: C.royal }}>{label}</p>
                <p className="mt-0.5 break-words text-[15px] xl:text-[16.5px] font-semibold leading-snug" style={{ color: C.navy }}>{value}</p>
                <p className="mt-0.5 text-[13.5px] xl:text-[14.5px] text-slate-500">{sub}</p>
              </div>
            </Wrapper>
          </motion.div>
        );
      })}

      <motion.div variants={fadeUp} className="pt-6">
        <p className="mb-3 text-[12px] xl:text-[13px] font-bold uppercase tracking-wider text-slate-400">Follow us</p>
        <div className="flex gap-2">
          {[Linkedin, Facebook, Instagram].map((Icon, i) => (
            <a
              key={i}
              href="#"
              aria-label="Social media"
              className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-300 text-slate-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0d2a56] hover:bg-[#0d2a56] hover:text-white"
            >
              <Icon size={16} />
            </a>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function FormAndInfo() {
  return (
    <section className={`bg-white ${SECTION_Y}`}>
      <Container>
        <div className="grid gap-8 lg:grid-cols-5 lg:gap-10 xl:gap-14">
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
          <InfoCards />
        </div>
      </Container>
    </section>
  );
}

function TrustStrip() {
  return (
    <section className="border-y border-slate-200 bg-white py-4 xl:py-5">
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={VIEW}
        className="mx-auto flex max-w-[1280px] flex-col gap-3 px-5 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-10 sm:px-8 lg:px-12"
      >
        {trust.map(({ icon: Icon, text }) => (
          <motion.li key={text} variants={fadeUp} className="flex items-center gap-2 text-[14px] xl:text-[15px] font-medium text-slate-600">
            <Icon size={16} style={{ color: C.gold }} className="flex-shrink-0" />
            {text}
          </motion.li>
        ))}
      </motion.ul>
    </section>
  );
}

/* ═══════════════════════════════
   3. OFFICE + REAL MAP
═══════════════════════════════ */
function OfficeAndMap() {
  return (
    <section id="office" className={SECTION_Y} style={{ background: C.mist }}>
      <Container>
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-10 xl:gap-14">
          {/* Office card */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW}>
            <p className={EYEBROW} style={{ color: C.gold }}>Our office</p>
            <h2 className={`${H2} mt-2 xl:mt-3`} style={{ color: C.navy }}>
              Based in Kuwait
            </h2>

            <div className="mt-6 lg:mt-7 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <div className="h-[3px]" style={{ background: C.gold }} />
              <div className="p-6 xl:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-[26px]" aria-hidden="true">🇰🇼</span>
                  <span className="rounded-full px-3 py-1.5 text-[12px] xl:text-[13px] font-bold text-white" style={{ background: C.navy }}>
                    Headquarters
                  </span>
                </div>
                <h3 className="font-display mt-4 text-[22px] xl:text-[25px] font-semibold" style={{ color: C.navy }}>Hawalli, Kuwait</h3>
                <p className="mt-1 text-[14px] xl:text-[15px] font-semibold" style={{ color: C.royal }}>Star House Recruitment Company</p>
                <p className="mt-3 text-[15px] xl:text-[16px] leading-relaxed text-slate-600">
                  {CONTACT.addressLine1}<br />
                  {CONTACT.addressLine2}<br />
                  {CONTACT.poBox}
                </p>
                <a href={CONTACT.phoneHref} className="mt-4 inline-flex items-center gap-2 text-[15px] xl:text-[16px] font-semibold text-slate-800 transition-colors hover:text-[#1d4fa0]">
                  <Phone size={16} style={{ color: C.royal }} />
                  {CONTACT.phoneLabel}
                </a>
                <a
                  href={`https://maps.google.com/?q=${CONTACT.mapsQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${btnBase} mt-5 w-full text-white focus-visible:outline-[#1d4fa0]`}
                  style={{ background: C.navy }}
                >
                  <Sheen />
                  <MapPin size={16} className="relative" />
                  <span className="relative">Get directions</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Real Google Map */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEW}
            className="relative min-h-[300px] overflow-hidden rounded-lg border border-slate-200 bg-slate-100"
          >
            <iframe
              title="Star House Recruitment Company location"
              src={CONTACT.mapsEmbed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              href={`https://maps.google.com/?q=${CONTACT.mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 rounded-md border border-slate-200 bg-white px-4 py-2.5 text-[13.5px] font-semibold shadow-md transition-colors hover:bg-slate-50"
              style={{ color: C.royal }}
            >
              Open in Google Maps →
            </a>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   4. QUICK CALL BAND
═══════════════════════════════ */
function QuickCallBand() {
  return (
    <section className="py-10 lg:py-12 xl:py-14" style={{ background: C.navy }}>
      <Container>
        <motion.div
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW}
          className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between lg:gap-8"
        >
          <motion.div variants={fadeUp}>
            <h3 className="font-display text-[22px] xl:text-[28px] font-semibold text-white">Prefer to talk? Call us now.</h3>
            <p className="mt-1 text-[14.5px] xl:text-[16px] text-slate-300">
              Our recruiters are available {CONTACT.hours}. Response within 24 hours.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
            <a href={CONTACT.phoneHref} className={`${btnBase} focus-visible:outline-[#eccd76]`} style={{ background: C.gold, color: C.navyDark }}>
              <Sheen />
              <Phone size={16} className="relative" />
              <span className="relative">{CONTACT.phoneLabel}</span>
            </a>
            <a href={`mailto:${CONTACT.businessEmail}`} className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}>
              <Mail size={16} />
              Email us
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   5. FAQ
═══════════════════════════════ */
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className={`bg-white ${SECTION_Y}`}>
      <Container>
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 xl:gap-20">
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW} className="lg:sticky lg:top-28 lg:self-start">
            <motion.p variants={fadeUp} className={EYEBROW} style={{ color: C.gold }}>
              Quick answers
            </motion.p>
            <motion.h2 variants={fadeUp} className={`${H2} mt-2 xl:mt-3`} style={{ color: C.navy }}>
              Common questions
            </motion.h2>
          </motion.div>

          <motion.div variants={stagger(0.06)} initial="hidden" whileInView="visible" viewport={VIEW}>
            {FAQS.map((faq, i) => {
              const isOpen = open === i;
              return (
                <motion.div key={faq.q} variants={fadeUp} className="border-t border-slate-200 last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start gap-4 py-4 xl:py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
                  >
                    <span className="flex-1 text-[15.5px] xl:text-[17.5px] font-semibold" style={{ color: C.navy }}>{faq.q}</span>
                    <span
                      className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full transition-colors duration-300"
                      style={{ background: isOpen ? C.navy : "#f1f5f9", color: isOpen ? C.goldLight : "#64748b" }}
                    >
                      {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 xl:pb-5 text-[15px] xl:text-[16.5px] leading-relaxed text-slate-600">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   6. CTA
═══════════════════════════════ */
function CTABanner() {
  return (
    <section className="relative overflow-hidden py-14 sm:py-16 lg:py-16 xl:py-20" style={{ background: C.navyDark }}>
      <StarOutline className="pointer-events-none absolute -left-[12%] top-1/2 w-[420px] lg:w-[500px] xl:w-[560px] -translate-y-1/2 opacity-[0.12]" />
      <Container className="relative z-10">
        <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={VIEW} className="max-w-[640px] xl:max-w-[720px]">
          <motion.div variants={fadeUp} className="mb-5 lg:mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2">
            <span className="h-2 w-2 flex-shrink-0 rounded-full" style={{ background: C.gold }} />
            <span className="text-[13px] xl:text-[14px] font-semibold text-white/90">Stop recruiting slowly. Start hiring smart.</span>
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-display text-[30px] sm:text-[42px] lg:text-[46px] xl:text-[54px] font-semibold leading-[1.1] tracking-[-0.015em] text-white">
            Ready to grow your workforce?
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 xl:mt-5 text-[16px] lg:text-[17px] xl:text-[18px] leading-[1.7] text-slate-300">
            From 10 hires to 4,000 workers, we deliver in 25–30 days. Your competitors are already with us.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-7 xl:mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={CONTACT.phoneHref} className={`${btnBase} focus-visible:outline-[#eccd76]`} style={{ background: C.gold, color: C.navyDark }}>
              <Sheen />
              <Phone size={16} className="relative" />
              <span className="relative">Call {CONTACT.phoneLabel}</span>
            </a>
            <a href={`mailto:${CONTACT.businessEmail}`} className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5 focus-visible:outline-white`}>
              <Mail size={16} />
              {CONTACT.businessEmail}
            </a>
          </motion.div>
          <motion.p variants={fadeUp} className="mt-6 xl:mt-7 text-[13.5px] xl:text-[14.5px] text-slate-500">
            Free consultation · No commitment · Hawalli, Kuwait · {CONTACT.poBox}
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}

/* ═══════════════════════════════
   PAGE
═══════════════════════════════ */
export default function Contact() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white font-body antialiased selection:bg-[#d1a125]/30">
        <Navbar />
        <main>
          <Hero />
          <FormAndInfo />
          <TrustStrip />
          <OfficeAndMap />
          <QuickCallBand />
          <FAQ />
          <CTABanner />
        </main>
        <Footer />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
          .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
          .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
        `}</style>
      </div>
    </MotionConfig>
  );
}