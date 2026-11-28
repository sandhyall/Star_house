// import { useState, useEffect, useRef } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import axios from "../Axios/Axios";
// import {
//   Search, BookOpen, ArrowRight, Clock, Send, Globe, Users,
//   FileText, Lightbulb, Calendar, ChevronRight, ChevronLeft,
//   Tag, RefreshCw, TrendingUp, Brain, BarChart2, X,
//   Briefcase, AlertTriangle,
// } from "lucide-react";
// import Navbar from "../components/layout/Navbar";
// import Footer from "../components/layout/Footer";
// import Container from "../components/ui/Container";
// import SectionHeading from "../components/ui/SectionHeading";


// const API   = "/blog";
// const EASE  = [0.22, 1, 0.36, 1];

// const TRENDING_TOPICS = [
//   { icon: Globe,       name: "OFW Deployment",  count: "8 articles" },
//   { icon: Users,       name: "Mass Hiring",      count: "5 articles" },
//   { icon: FileText,    name: "Visa Processing",  count: "6 articles" },
//   { icon: Search,      name: "Executive Search", count: "4 articles" },
//   { icon: Lightbulb,   name: "HR Strategy",      count: "9 articles" },
//   { icon: TrendingUp,  name: "Retention",        count: "7 articles" },
//   { icon: Brain,       name: "AI in Hiring",     count: "3 articles" },
//   { icon: BarChart2,   name: "Market Trends",    count: "5 articles" },
// ];

// /* ─── Helpers ────────────────────────────────────────────────────────────── */
// const readTime = (content = "") =>
//   Math.max(1, Math.ceil(content.split(/\s+/).length / 200));

// const fmtDate = (d) =>
//   d
//     ? new Date(d).toLocaleDateString("en-GB", {
//         day: "numeric", month: "short", year: "numeric",
//       })
//     : "";

// /* ─── CSS animations ─────────────────────────────────────────────────────── */
// const ANIM_CSS = `
//   @keyframes blob1 {
//     0%,100% { transform: scale(1)    translate(0,0);        opacity:.08; }
//     33%      { transform: scale(1.15) translate(20px,-16px); opacity:.13; }
//     66%      { transform: scale(.9)   translate(-14px,10px); opacity:.06; }
//   }
//   @keyframes blob2 {
//     0%,100% { transform: scale(1.1)  translate(0,0);        opacity:.06; }
//     33%      { transform: scale(.88)  translate(-18px,14px); opacity:.11; }
//     66%      { transform: scale(1.18) translate(12px,-8px);  opacity:.05; }
//   }
//   @keyframes shimmer-text {
//     0%   { background-position: -200% center; }
//     100% { background-position:  200% center; }
//   }
//   @keyframes spin-slow  { to { transform: rotate(360deg);  } }
//   @keyframes pulse-dot  {
//     0%,100% { opacity:.7; transform:scale(1); }
//     50%     { opacity:1;  transform:scale(1.3); }
//   }
//   .blob1 { animation: blob1 10s ease-in-out infinite; }
//   .blob2 { animation: blob2 13s ease-in-out infinite; }
//   .ring-cw  { animation: spin-slow 24s linear infinite; }
//   .ring-ccw { animation: spin-slow 30s linear infinite reverse; }
//   .pulse-dot { animation: pulse-dot 2s ease-in-out infinite; }
//   .shimmer-h {
//     background: linear-gradient(90deg,#fff 0%,rgba(255,255,255,.45) 40%,#fff 60%,rgba(255,255,255,.45) 100%);
//     background-size: 200% auto;
//     -webkit-background-clip: text;
//     -webkit-text-fill-color: transparent;
//     background-clip: text;
//     animation: shimmer-text 3.5s linear infinite;
//   }
//   .card-lift {
//     transition: transform .35s cubic-bezier(.22,1,.36,1),
//                 box-shadow .35s cubic-bezier(.22,1,.36,1),
//                 border-color .35s;
//   }
//   .card-lift:hover {
//     transform: translateY(-6px);
//     box-shadow: 0 24px 56px rgba(21,72,149,.12);
//     border-color: rgba(21,72,149,.22) !important;
//   }
//   .scrollbar-hide::-webkit-scrollbar { display:none; }
//   .scrollbar-hide { -ms-overflow-style:none; scrollbar-width:none; }
// `;

// /* ─── Framer variants ────────────────────────────────────────────────────── */
// const fadeUp = {
//   hidden:  { opacity: 0, y: 28 },
//   visible: (i = 0) => ({
//     opacity: 1, y: 0,
//     transition: { duration: 0.65, ease: EASE, delay: i * 0.07 },
//   }),
// };

// /* ─── Skeleton ───────────────────────────────────────────────────────────── */
// const SkeletonCard = () => (
//   <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
//     <div className="h-52 bg-gray-100" />
//     <div className="p-6 space-y-3">
//       <div className="h-3 w-24 bg-gray-100 rounded-full" />
//       <div className="h-5 bg-gray-100 rounded-lg" />
//       <div className="h-4 w-5/6 bg-gray-100 rounded-lg" />
//       <div className="h-3 w-1/3 bg-gray-100 rounded-full mt-5" />
//     </div>
//   </div>
// );

// /* ─── Hero card (featured post) ──────────────────────────────────────────── */
// const HeroCard = ({ blog, onClick }) => (
//   <motion.div
//     initial={{ opacity: 0, y: 24 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 0.7, ease: EASE }}
//     onClick={onClick}
//     className="group relative rounded-3xl overflow-hidden cursor-pointer bg-[#071a3a]"
//     style={{ minHeight: 520 }}
//   >
//     {blog.heroImage && (
//       <img
//         src={blog.heroImage}
//         alt={blog.title}
//         className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-40 group-hover:scale-[1.03] transition-all duration-700"
//       />
//     )}

//     {/* Gradient overlay */}
//     <div className="absolute inset-0 bg-gradient-to-t from-[#071a3a]/96 via-[#071a3a]/55 to-transparent" />

//     {/* Top accent line */}
//     <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#154895] via-[#C5282B] to-[#154895]" />

//     {/* Dot grid texture */}
//     <div className="absolute inset-0 opacity-[.04]"
//       style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "26px 26px" }} />

//     <div className="relative flex flex-col justify-end h-full p-10 md:p-14" style={{ minHeight: 520 }}>
//       {/* Badges */}
//       <div className="flex items-center gap-3 mb-5">
//         <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-[#C5282B] text-white uppercase tracking-wider">
//           <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-white/80" />
//           Featured
//         </span>
//         {blog.category && (
//           <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white/10 text-white/75 backdrop-blur-sm border border-white/12">
//             <Tag className="w-3 h-3" />
//             {blog.category}
//           </span>
//         )}
//       </div>

//       <h2
//         className="text-3xl md:text-5xl font-bold text-white leading-[1.1] mb-4 max-w-3xl"
//         style={{ fontFamily: "'Playfair Display', serif" }}
//       >
//         {blog.title}
//       </h2>

//       {blog.excerpt && (
//         <p className="text-white/60 text-sm md:text-base leading-relaxed mb-8 max-w-2xl line-clamp-2">
//           {blog.excerpt}
//         </p>
//       )}

//       <div className="flex items-center justify-between flex-wrap gap-4">
//         <div className="flex items-center gap-5 text-white/40 text-xs font-medium">
//           <span className="flex items-center gap-2">
//             <Calendar className="w-3.5 h-3.5" />
//             {fmtDate(blog.publishedAt)}
//           </span>
//           <span className="w-px h-3 bg-white/20" />
//           <span className="flex items-center gap-2">
//             <Clock className="w-3.5 h-3.5" />
//             {readTime(blog.excerpt)} min read
//           </span>
//         </div>
//         <span className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-white text-[#154895] text-sm font-bold group-hover:bg-[#154895] group-hover:text-white transition-all duration-300 shadow-xl shadow-black/20">
//           Read article
//           <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
//         </span>
//       </div>
//     </div>
//   </motion.div>
// );

// /* ─── Blog card ──────────────────────────────────────────────────────────── */
// const BlogCard = ({ blog, onClick, index }) => (
//   <motion.article
//     custom={index}
//     variants={fadeUp}
//     initial="hidden"
//     whileInView="visible"
//     viewport={{ once: true }}
//     onClick={onClick}
//     className="card-lift bg-white border border-gray-100/80 rounded-2xl overflow-hidden cursor-pointer flex flex-col"
//   >
//     {/* Image */}
//     <div className="relative overflow-hidden bg-gray-50" style={{ height: 220 }}>
//       {blog.heroImage ? (
//         <img
//           src={blog.heroImage}
//           alt={blog.title}
//           className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
//         />
//       ) : (
//         <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#154895]/6 to-[#154895]/2">
//           <BookOpen className="w-10 h-10 text-[#154895]/20" />
//         </div>
//       )}
//       {blog.category && (
//         <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-white/95 text-[#154895] uppercase tracking-wider shadow-sm backdrop-blur-sm">
//           <Tag className="w-2.5 h-2.5" />
//           {blog.category}
//         </span>
//       )}
//     </div>

//     {/* Body */}
//     <div className="p-6 flex flex-col flex-1">
//       <h3
//         className="text-[15px] font-bold text-gray-900 leading-snug mb-2.5 line-clamp-2 group-hover:text-[#154895] transition-colors duration-300"
//         style={{ fontFamily: "'Playfair Display', serif" }}
//       >
//         {blog.title}
//       </h3>
//       {blog.excerpt && (
//         <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 flex-1 mb-5">
//           {blog.excerpt}
//         </p>
//       )}

//       <div className="flex items-center justify-between pt-4 border-t border-gray-50/80">
//         <div className="flex items-center gap-3 text-[11px] text-gray-400 font-medium">
//           <span className="flex items-center gap-1.5">
//             <Calendar className="w-3 h-3" />
//             {fmtDate(blog.publishedAt)}
//           </span>
//           <span className="w-px h-3 bg-gray-200" />
//           <span className="flex items-center gap-1.5">
//             <Clock className="w-3 h-3" />
//             {readTime(blog.excerpt)} min
//           </span>
//         </div>
//         <span className="flex items-center gap-1 text-[11px] font-bold text-[#154895] opacity-0 group-hover:opacity-100 translate-x-1 group-hover:translate-x-0 transition-all duration-300">
//           Read <ChevronRight className="w-3.5 h-3.5" />
//         </span>
//       </div>
//     </div>
//   </motion.article>
// );

// /* ─── Recent post list row ───────────────────────────────────────────────── */
// const RecentRow = ({ blog, index, onClick }) => (
//   <motion.div
//     custom={index}
//     variants={fadeUp}
//     initial="hidden"
//     whileInView="visible"
//     viewport={{ once: true }}
//     onClick={onClick}
//     className="card-lift bg-white border border-gray-100 rounded-2xl p-5 flex gap-5 items-center cursor-pointer"
//   >
//     {/* Thumb */}
//     <div
//       className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-[#154895]/10 to-[#154895]/4 flex items-center justify-center"
//     >
//       {blog.heroImage ? (
//         <img src={blog.heroImage} alt={blog.title} className="w-full h-full object-cover" />
//       ) : (
//         <BookOpen className="w-6 h-6 text-[#154895]/30" />
//       )}
//     </div>

//     {/* Content */}
//     <div className="flex-1 min-w-0">
//       {blog.category && (
//         <span className="text-[10px] font-bold text-[#C5282B] uppercase tracking-wider">
//           {blog.category}
//         </span>
//       )}
//       <p
//         className="font-bold text-gray-900 text-sm sm:text-base leading-snug mt-0.5 line-clamp-2 hover:text-[#154895] transition-colors"
//         style={{ fontFamily: "'Playfair Display', serif" }}
//       >
//         {blog.title}
//       </p>
//       <div className="flex items-center gap-3 mt-2 text-[11px] text-gray-400">
//         <span>{fmtDate(blog.publishedAt)}</span>
//         <span className="w-px h-2.5 bg-gray-200" />
//         <span className="flex items-center gap-1">
//           <Clock className="w-3 h-3" />
//           {readTime(blog.excerpt)} min
//         </span>
//       </div>
//     </div>

//     <ChevronRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
//   </motion.div>
// );

// /* ─── Newsletter ─────────────────────────────────────────────────────────── */
// function Newsletter() {
//   const [email, setEmail] = useState("");
//   const [subscribed, setSubscribed] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubscribe = async (e) => {
//     e?.preventDefault();
//     if (!email || loading) return;

//     setLoading(true);
//     setError("");

//     try {
//       const { data } = await axios.post("/enquiry", {
//         type: "newsletter",
//         email,
//       });

//       if (data.success) {
//         setSubscribed(true);
//         setEmail("");
//         setTimeout(() => setSubscribed(false), 4000);
//       } else {
//         setError(data.message || "Something went wrong");
//       }
//     } catch (err) {
//       console.error(err);
//       setError("Failed to subscribe. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="relative bg-gradient-to-br from-[#0d2454] via-[#154895] to-[#1a56b0] rounded-3xl p-10 lg:p-14 overflow-hidden">
//       {/* Texture */}
//       <div className="absolute inset-0 opacity-[.05]"
//         style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
//       {/* Blobs */}
//       <div className="blob1 absolute -top-20 -right-20 w-64 h-64 bg-white rounded-full blur-3xl pointer-events-none" />
//       <div className="blob2 absolute -bottom-16 -left-16 w-48 h-48 bg-[#C5282B] rounded-full blur-3xl pointer-events-none" />

//       <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">
//         <motion.div
//           initial={{ opacity: 0, x: -24 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7, ease: EASE }}
//         >
//           <span className="text-[11px] font-bold text-white/45 uppercase tracking-widest">Stay Updated</span>
//           <h2
//             className="mt-3 text-3xl font-bold text-white leading-tight"
//             style={{ fontFamily: "'Playfair Display', serif" }}
//           >
//             Recruitment Insights, Delivered Weekly
//           </h2>
//           <p className="mt-3 text-white/55 text-sm leading-relaxed">
//             Join 5,000+ HR leaders who read our digest every Thursday.
//           </p>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, x: 24 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7, ease: EASE }}
//         >
//           {subscribed ? (
//             <div className="flex items-center gap-3 bg-white/10 rounded-xl px-5 py-4 border border-white/15">
//               <span className="w-7 h-7 rounded-full bg-emerald-400/20 flex items-center justify-center text-emerald-300 font-bold text-sm flex-shrink-0">✓</span>
//               <p className="text-white text-sm font-semibold">You're subscribed — check your inbox!</p>
//             </div>
//           ) : (
//             <>
//               <div className="flex gap-2.5">
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="your@email.com"
//                   onKeyDown={(e) => e.key === "Enter" && handleSubscribe()}
//                   className="flex-1 bg-white/10 border border-white/18 rounded-xl px-5 py-4 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/38 focus:bg-white/14 transition-all"
//                 />
//                 <motion.button
//                   whileHover={{ scale: 1.03, y: -1 }}
//                   whileTap={{ scale: 0.97 }}
//                   onClick={handleSubscribe}
//                   disabled={loading}
//                   className="flex items-center gap-2 px-6 py-4 rounded-xl bg-white text-[#154895] text-sm font-bold hover:bg-gray-50 disabled:opacity-60 transition-colors flex-shrink-0 shadow-lg shadow-black/10"
//                 >
//                   <Send className="w-3.5 h-3.5" />
//                   {loading ? "Subscribing..." : "Subscribe"}
//                 </motion.button>
//               </div>
//               {error && (
//                 <p className="mt-2 text-red-300 text-xs">{error}</p>
//               )}
//             </>
//           )}
//           <p className="mt-3 text-white/30 text-xs">No spam. Unsubscribe anytime.</p>
//         </motion.div>
//       </div>
//     </div>
//   );
// }

// /* ─── Main page ──────────────────────────────────────────────────────────── */
// export default function BlogPage() {
//   const navigate = useNavigate();

//   const [blogs,          setBlogs]          = useState([]);
//   const [loading,        setLoading]        = useState(true);
//   const [search,         setSearch]         = useState("");
//   const [activeCategory, setActiveCategory] = useState("All");
//   const [page,           setPage]           = useState(1);
//   const [totalPages,     setTotalPages]     = useState(1);
//   const [totalCount,     setTotalCount]     = useState(0);
//   const [categories,     setCategories]     = useState(["All"]);
//   const searchTimeout = useRef();

//   // FIX: Accept all params explicitly so the function never closes over stale state.
//   const fetchBlogs = async ({ pg = 1, cat = "All", q = "" } = {}) => {
//     setLoading(true);
//     try {
//       const params = { page: pg, limit: 9 };
//       if (q)           params.search   = q;
//       if (cat !== "All") params.category = cat;

//       const { data } = await axios.get(API, { params });
//       setBlogs(data.blogs);
//       setTotalPages(data.totalPages);
//       setTotalCount(data.total ?? data.blogs.length);

//       // Only rebuild category list on the unfiltered default fetch
//       if (cat === "All" && !q) {
//         const cats = ["All", ...new Set(data.blogs.map((b) => b.category).filter(Boolean))];
//         setCategories(cats);
//       }
//     } catch (err) {
//       console.error(err);
//     }
//     setLoading(false);
//   };

//   // FIX: Pass current state values explicitly — no stale closure risk.
//   useEffect(() => {
//     fetchBlogs({ pg: page, cat: activeCategory, q: search });
//   }, [page, activeCategory]);

//   // FIX: Debounced search passes the latest search value directly.
//   useEffect(() => {
//     clearTimeout(searchTimeout.current);
//     searchTimeout.current = setTimeout(() => {
//       setPage(1);
//       fetchBlogs({ pg: 1, cat: activeCategory, q: search });
//     }, 350);
//     return () => clearTimeout(searchTimeout.current);
//   }, [search]);

//   const featured       = blogs[0];
//   const rest           = blogs.slice(1);
//   const recentPosts    = blogs.slice(0, 4);
//   const isDefaultView  = !search && activeCategory === "All" && page === 1;
//   const showFeatured   = isDefaultView && !!featured;
//   const gridBlogs      = search || activeCategory !== "All" || page > 1 ? blogs : rest;

//   return (
//     <div className="min-h-screen bg-[#f7f8fc] font-inter">
//       <style>{ANIM_CSS}</style>

//       {/* ── 1. HERO ───────────────────────────────────────────────────── */}
//       <section className="relative bg-gradient-to-br from-[#154895] to-[#0d3270] pt-16 sm:pt-16 pb-0 overflow-hidden">
//         {/* Blobs */}
//         <div className="blob1 absolute -top-40 -left-40 w-[560px] h-[560px] bg-white rounded-full blur-3xl pointer-events-none" />
//         <div className="blob2 absolute -bottom-32 -right-32 w-[480px] h-[480px] bg-[#C5282B] rounded-full blur-3xl pointer-events-none" />
//         {/* Dot grid */}
//         <div className="absolute inset-0 opacity-[.04]"
//           style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "30px 30px" }} />
//         {/* Spinning rings */}
//         <div className="ring-cw  absolute top-16 right-20 w-72 h-72 border border-dashed border-white/10 rounded-full pointer-events-none" />
//         <div className="ring-ccw absolute bottom-20 left-14 w-44 h-44 border border-dashed border-white/10 rounded-full pointer-events-none" />

//         <Container className="relative z-10">
//           {/* Breadcrumb */}
//           <motion.div
//             initial={{ opacity: 0, y: 10 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.5 }}
//             className="flex items-center gap-2 mb-8 text-sm text-white/45 font-medium"
//           >
//             <a href="/" className="hover:text-white/70 transition-colors">Home</a>
//             <ChevronRight size={13} className="text-white/25" />
//             <span className="text-white/70">Insights</span>
//           </motion.div>

//           {/* Eyebrow */}
//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.1, duration: 0.5 }}
//             className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 mb-7"
//           >
//             <span className="pulse-dot w-2 h-2 rounded-full bg-[#C5282B]" />
//             <span className="text-[11px] font-bold text-white/65 uppercase tracking-widest">
//               Insights &amp; Resources
//             </span>
//           </motion.div>

//           {/* Headline */}
//           <motion.h1
//             initial={{ opacity: 0, y: 24 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.15, duration: 0.75, ease: EASE }}
//             className="shimmer-h font-bold leading-[1.1] tracking-tight mb-5 max-w-3xl"
//             style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(34px, 6vw, 62px)" }}
//           >
//             Expert Insights on<br />Global Recruitment
//           </motion.h1>

//           <motion.p
//             initial={{ opacity: 0, y: 18 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.28, duration: 0.65 }}
//             className="text-white/60 text-base sm:text-lg leading-relaxed max-w-xl mb-9"
//           >
//             Industry trends, hiring strategies, and workforce intelligence from
//             Qatar's leading manpower consultancy.
//           </motion.p>

//           {/* Search */}
//           <motion.div
//             initial={{ opacity: 0, y: 14 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: 0.4, duration: 0.6 }}
//             className="max-w-lg mb-9"
//           >
//             <div className="bg-white/10 backdrop-blur-sm border border-white/18 rounded-2xl flex items-center px-5 py-1 gap-3 focus-within:border-white/35 focus-within:bg-white/14 transition-all">
//               <Search className="w-4 h-4 text-white/35 flex-shrink-0" />
//               <input
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 placeholder="Search articles…"
//                 className="flex-1 outline-none text-sm text-white placeholder:text-white/35 bg-transparent py-3.5"
//               />
//               {search && (
//                 <button
//                   onClick={() => setSearch("")}
//                   className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center hover:bg-white/25 transition-colors flex-shrink-0"
//                 >
//                   <X className="w-3 h-3 text-white" />
//                 </button>
//               )}
//             </div>
//           </motion.div>

//           {/* Stats pills */}
//           <motion.div
//             className="flex flex-wrap gap-2.5 sm:gap-3 pb-14 sm:pb-20"
//             initial="hidden"
//             animate="visible"
//             variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.55 } } }}
//           >
//             {[
//               { icon: BookOpen,  label: `${totalCount || "—"} Articles` },
//               { icon: Tag,       label: `${categories.length - 1 || "—"} Categories` },
//               { icon: RefreshCw, label: "Updated Weekly" },
//             ].map(({ icon: Icon, label }) => (
//               <motion.div
//                 key={label}
//                 variants={{ hidden: { opacity: 0, scale: 0.8, y: 6 }, visible: { opacity: 1, scale: 1, y: 0 } }}
//                 transition={{ type: "spring", stiffness: 260, damping: 20 }}
//                 className="flex items-center gap-2 bg-white/10 border border-white/15 rounded-full px-4 py-2 text-xs font-semibold text-white/65"
//               >
//                 <Icon size={12} className="text-brand-secondary" />
//                 {label}
//               </motion.div>
//             ))}
//           </motion.div>
//         </Container>

//         {/* Wave */}
//         <div className="relative" style={{ height: 64, marginBottom: -2 }}>
//           <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg"
//             className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
//             <path d="M0 64V32C320 0 640 64 960 32C1200 8 1360 52 1440 32V64H0Z" fill="#f7f8fc" />
//           </svg>
//         </div>
//       </section>

//       {/* ── 2. STICKY CATEGORY FILTER ─────────────────────────────────── */}
//       <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-sm shadow-gray-200/40">
//         <Container>
//           <div className="flex items-center gap-2 overflow-x-auto py-3.5 scrollbar-hide">
//             {categories.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => { setActiveCategory(cat); setPage(1); }}
//                 className={`shrink-0 px-4 py-2 rounded-xl text-xs font-bold transition-all duration-250 ${
//                   activeCategory === cat
//                     ? "bg-[#154895] text-white shadow-md shadow-[#154895]/22"
//                     : "bg-gray-100 text-gray-500 hover:bg-gray-200/80 hover:text-gray-700"
//                 }`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>
//         </Container>
//       </div>

//       {/* ── 3. FEATURED POST ──────────────────────────────────────────── */}
//       {showFeatured && !loading && (
//         <section className="bg-[#f7f8fc] pt-14 pb-6">
//           <Container>
//             <SectionHeading tag="Featured" title="Editor's Pick" />
//             <div className="mt-10">
//               <HeroCard blog={featured} onClick={() => navigate(`/blog/${featured.slug}`)} />
//             </div>
//           </Container>
//         </section>
//       )}

//       {/* ── 4. ARTICLE GRID ───────────────────────────────────────────── */}
//       <section className="bg-[#f7f8fc] pt-10 pb-20">
//         <Container>
//           {/* Section header */}
//           {!loading && gridBlogs.length > 0 && (
//             <div className="flex items-center gap-4 mb-8">
//               <SectionHeading
//                 tag={search ? "Results" : activeCategory !== "All" ? activeCategory : "All Articles"}
//                 title={search ? `Results for "${search}"` : isDefaultView ? "Latest Articles" : activeCategory}
//                 className="flex-1"
//               />
//               <span className="text-xs text-gray-400 font-medium shrink-0 mt-auto">
//                 {gridBlogs.length} article{gridBlogs.length !== 1 ? "s" : ""}
//               </span>
//             </div>
//           )}

//           {/* Loading */}
//           {loading && (
//             <AnimatePresence>
//               <motion.div
//                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//                 className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
//               >
//                 {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
//               </motion.div>
//             </AnimatePresence>
//           )}

//           {/* Empty */}
//           {!loading && blogs.length === 0 && (
//             <div className="flex flex-col items-center justify-center py-36 text-center">
//               <div className="w-20 h-20 rounded-3xl bg-[#154895]/6 flex items-center justify-center mb-5">
//                 <BookOpen className="w-9 h-9 text-[#154895]/25" />
//               </div>
//               <h3 className="text-xl font-bold text-gray-800 mb-2"
//                 style={{ fontFamily: "'Playfair Display', serif" }}>
//                 No articles found
//               </h3>
//               <p className="text-gray-400 text-sm max-w-xs mb-6">
//                 {search
//                   ? `No results for "${search}". Try a different search term.`
//                   : "Check back soon for new articles."}
//               </p>
//               {(search || activeCategory !== "All") && (
//                 <motion.button
//                   whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
//                   onClick={() => { setSearch(""); setActiveCategory("All"); }}
//                   className="px-6 py-3 bg-[#154895] text-white text-sm font-bold rounded-xl hover:bg-[#0d3270] transition-colors"
//                 >
//                   Clear filters
//                 </motion.button>
//               )}
//             </div>
//           )}

//           {/* Grid */}
//           <AnimatePresence mode="wait">
//             {!loading && gridBlogs.length > 0 && (
//               <motion.div
//                 key={activeCategory + search + page}
//                 initial={{ opacity: 0, y: 10 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -8 }}
//                 transition={{ duration: 0.35, ease: EASE }}
//                 className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
//               >
//                 {gridBlogs.map((blog, i) => (
//                   <BlogCard
//                     key={blog._id}
//                     blog={blog}
//                     index={i}
//                     onClick={() => navigate(`/blog/${blog.slug}`)}
//                   />
//                 ))}
//               </motion.div>
//             )}
//           </AnimatePresence>

//           {/* Pagination */}
//           {!loading && totalPages > 1 && (
//             <div className="flex items-center justify-center gap-2 mt-14">
//               <button
//                 onClick={() => setPage((p) => Math.max(1, p - 1))}
//                 disabled={page === 1}
//                 className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
//               >
//                 <ChevronLeft className="w-3.5 h-3.5" /> Prev
//               </button>
//               {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
//                 <button
//                   key={p}
//                   onClick={() => setPage(p)}
//                   className={`w-10 h-10 text-sm font-bold rounded-xl transition-all ${
//                     p === page
//                       ? "bg-[#154895] text-white shadow-md shadow-[#154895]/25"
//                       : "text-gray-500 bg-white border border-gray-200 hover:bg-gray-50"
//                   }`}
//                 >
//                   {p}
//                 </button>
//               ))}
//               <button
//                 onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
//                 disabled={page === totalPages}
//                 className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
//               >
//                 Next <ChevronRight className="w-3.5 h-3.5" />
//               </button>
//             </div>
//           )}
//         </Container>
//       </section>

//       {/* ── 5. NEWSLETTER ─────────────────────────────────────────────── */}
//       <section className="bg-white py-20">
//         <Container>
//           <Newsletter />
//         </Container>
//       </section>

//       {/* ── 6. TRENDING TOPICS ────────────────────────────────────────── */}
//       <section className="bg-[#f7f8fc] py-20">
//         <Container>
//           <SectionHeading tag="Quick Reads" title="Trending Topics" />
//           <div className="mt-10 flex overflow-x-auto gap-3 pb-2 scrollbar-hide">
//             {TRENDING_TOPICS.map((topic, i) => {
//               const Icon = topic.icon;
//               return (
//                 <motion.div
//                   key={topic.name}
//                   custom={i}
//                   variants={fadeUp}
//                   initial="hidden"
//                   whileInView="visible"
//                   viewport={{ once: true }}
//                   whileHover={{ y: -4, scale: 1.03 }}
//                   transition={{ type: "spring", stiffness: 300, damping: 22 }}
//                   className="group bg-white border border-gray-100 rounded-2xl px-6 py-5 flex flex-col gap-1.5 min-w-[172px] cursor-pointer hover:border-[#154895]/25 hover:bg-[#154895]/3 flex-shrink-0 transition-colors duration-300"
//                 >
//                   <Icon className="w-5 h-5 text-gray-300 group-hover:text-[#154895] transition-colors duration-300 mb-0.5" />
//                   <p className="font-bold text-gray-800 text-sm group-hover:text-[#154895] transition-colors duration-300">
//                     {topic.name}
//                   </p>
//                   <p className="text-[11px] text-gray-400">{topic.count}</p>
//                 </motion.div>
//               );
//             })}
//           </div>
//         </Container>
//       </section>

//       {/* ── 7. RECENT POSTS LIST ──────────────────────────────────────── */}
//       {!loading && recentPosts.length > 0 && isDefaultView && (
//         <section className="bg-white py-20">
//           <Container>
//             <SectionHeading tag="Recent" title="Latest From the Blog" />
//             <div className="mt-10 max-w-4xl mx-auto space-y-3">
//               {recentPosts.map((blog, i) => (
//                 <RecentRow
//                   key={blog._id}
//                   blog={blog}
//                   index={i}
//                   onClick={() => navigate(`/blog/${blog.slug}`)}
//                 />
//               ))}
//             </div>
//           </Container>
//         </section>
//       )}

//       {/* ── 8. CTA BANNER ─────────────────────────────────────────────── */}
//       {!loading && blogs.length > 0 && (
//         <section className="bg-[#f7f8fc] py-20">
//           <Container>
//             <motion.div
//               variants={fadeUp}
//               initial="hidden"
//               whileInView="visible"
//               viewport={{ once: true }}
//               className="relative bg-gradient-to-br from-[#0d2454] via-[#154895] to-[#1a56b0] rounded-3xl p-12 lg:p-16 text-center overflow-hidden"
//             >
//               {/* Texture */}
//               <div className="absolute inset-0 opacity-[.05]"
//                 style={{ backgroundImage: "radial-gradient(circle,#fff 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
//               {/* Top accent */}
//               <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#C5282B] to-transparent" />
//               {/* Blobs */}
//               <div className="blob1 absolute -top-16 -right-16 w-56 h-56 bg-white rounded-full blur-3xl pointer-events-none" />
//               <div className="blob2 absolute -bottom-12 -left-12 w-44 h-44 bg-[#C5282B] rounded-full blur-3xl pointer-events-none" />

//               <div className="relative z-10">
//                 <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">
//                   Partner With Us
//                 </span>
//                 <h2
//                   className="mt-4 text-3xl sm:text-4xl font-bold text-white leading-tight max-w-2xl mx-auto"
//                   style={{ fontFamily: "'Playfair Display', serif" }}
//                 >
//                   Ready to Build Your Team in Qatar?
//                 </h2>
//                 <p className="mt-4 text-base text-white/55 max-w-lg mx-auto leading-relaxed">
//                   Talk to our specialists and design the right hiring strategy for your business.
//                 </p>
//                 <div className="mt-10 flex flex-wrap justify-center gap-4">
//                   <motion.button
//                     whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
//                     onClick={() => navigate("/quote")}
//                     className="bg-white text-[#154895] font-bold rounded-2xl px-8 py-4 hover:bg-gray-50 transition-colors duration-300 shadow-xl shadow-black/10"
//                   >
//                     Get Free Quote
//                   </motion.button>
//                   <motion.button
//                     whileHover={{ scale: 1.03, y: -1 }} whileTap={{ scale: 0.97 }}
//                     onClick={() => navigate("/contact")}
//                     className="bg-[#C5282B] text-white font-bold rounded-2xl px-8 py-4 hover:bg-[#a82226] inline-flex items-center gap-2 transition-colors duration-300"
//                   >
//                     Request Manpower <ArrowRight className="w-4 h-4" />
//                   </motion.button>
//                 </div>
//               </div>
//             </motion.div>
//           </Container>
//         </section>
//       )}

//     </div>
//   );
// }

// // import { useState, useEffect, useRef } from "react";
// // import { motion, AnimatePresence, MotionConfig } from "framer-motion";
// // import { useNavigate } from "react-router-dom";
// // import axios from "../Axios/Axios";
// // import {
// //   Search, BookOpen, ArrowRight, Clock, Send, Globe, Users,
// //   FileText, Lightbulb, Calendar, ChevronRight, ChevronLeft,
// //   RefreshCw, TrendingUp, Brain, BarChart2, X, Check,
// // } from "lucide-react";
// // import Navbar from "../components/layout/Navbar";
// // import Footer from "../components/layout/Footer";
// // import Container from "../components/ui/Container";

// // const API = "/blog";

// // /* ─── Brand palette (from the Star House logo — same as every other page) ─── */
// // const C = {
// //   navy: "#0d2a56",
// //   navyDark: "#081a38",
// //   royal: "#1d4fa0",
// //   gold: "#d1a125",
// //   goldLight: "#eccd76",
// //   mist: "#f3f6fb",
// // };

// // const EASE = [0.22, 1, 0.36, 1];
// // const VIEW = { once: true, margin: "-60px" };
// // const fadeUp = {
// //   hidden: { opacity: 0, y: 20 },
// //   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// // };
// // const fadeUpCustom = {
// //   hidden: { opacity: 0, y: 24 },
// //   visible: (i = 0) => ({
// //     opacity: 1, y: 0,
// //     transition: { duration: 0.55, ease: EASE, delay: i * 0.06 },
// //   }),
// // };
// // const stagger = (gap = 0.08, delay = 0) => ({
// //   hidden: {},
// //   visible: { transition: { staggerChildren: gap, delayChildren: delay } },
// // });
// // const lineReveal = {
// //   hidden: { y: "105%" },
// //   visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
// // };

// // const btnBase =
// //   "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
// // const Sheen = () => (
// //   <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
// // );

// // const onActivateKeys = (handler) => (e) => {
// //   if (e.key === "Enter" || e.key === " ") {
// //     e.preventDefault();
// //     handler();
// //   }
// // };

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

// // const TRENDING_TOPICS = [
// //   { icon: Globe, name: "Overseas Deployment", count: "8 articles" },
// //   { icon: Users, name: "Mass Hiring", count: "5 articles" },
// //   { icon: FileText, name: "Visa Processing", count: "6 articles" },
// //   { icon: Search, name: "Executive Search", count: "4 articles" },
// //   { icon: Lightbulb, name: "HR Strategy", count: "9 articles" },
// //   { icon: TrendingUp, name: "Retention", count: "7 articles" },
// //   { icon: Brain, name: "AI in Hiring", count: "3 articles" },
// //   { icon: BarChart2, name: "Market Trends", count: "5 articles" },
// // ];

// // /* ─── Helpers ─── */
// // const readTime = (content = "") => Math.max(1, Math.ceil(content.split(/\s+/).length / 200));
// // const fmtDate = (d) => (d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");
// // const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// // /* ─── Skeletons ─── */
// // const SkeletonCard = () => (
// //   <div className="animate-pulse overflow-hidden rounded-lg border border-slate-200 bg-white">
// //     <div className="h-48 bg-slate-100" />
// //     <div className="space-y-3 p-6">
// //       <div className="h-3 w-24 rounded-full bg-slate-100" />
// //       <div className="h-5 rounded bg-slate-100" />
// //       <div className="h-4 w-5/6 rounded bg-slate-100" />
// //     </div>
// //   </div>
// // );

// // /* ─── Featured post ─── */
// // const HeroCard = ({ blog, onClick }) => (
// //   <motion.article
// //     variants={fadeUp}
// //     initial="hidden"
// //     whileInView="visible"
// //     viewport={VIEW}
// //     onClick={onClick}
// //     onKeyDown={onActivateKeys(onClick)}
// //     role="link"
// //     tabIndex={0}
// //     aria-label={`Read featured article: ${blog.title}`}
// //     className="group relative cursor-pointer overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
// //     style={{ background: C.navyDark, minHeight: 460 }}
// //   >
// //     {blog.heroImage && (
// //       <img
// //         src={blog.heroImage}
// //         alt=""
// //         className="absolute inset-0 h-full w-full object-cover opacity-40 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-35"
// //       />
// //     )}
// //     <div className="absolute inset-0 bg-gradient-to-t from-[#081a38] via-[#081a38]/60 to-transparent" />
// //     <StarOutline className="pointer-events-none absolute -right-16 -top-16 w-64 opacity-[0.12]" />

// //     <div className="relative flex h-full min-h-[460px] flex-col justify-end p-8 sm:p-12">
// //       <div className="mb-5 flex items-center gap-3">
// //         <span
// //           className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider"
// //           style={{ background: C.gold, color: C.navyDark }}
// //         >
// //           Featured
// //         </span>
// //         {blog.category && (
// //           <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/75">
// //             {blog.category}
// //           </span>
// //         )}
// //       </div>

// //       <h2 className="font-display max-w-2xl text-[28px] font-semibold leading-[1.15] text-white sm:text-[42px]">
// //         {blog.title}
// //       </h2>
// //       {blog.excerpt && (
// //         <p className="mt-4 line-clamp-2 max-w-xl text-[15px] leading-relaxed text-slate-300">{blog.excerpt}</p>
// //       )}

// //       <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
// //         <div className="flex items-center gap-4 text-[13px] font-medium text-slate-400">
// //           <span className="flex items-center gap-1.5"><Calendar size={13} aria-hidden="true" />{fmtDate(blog.publishedAt)}</span>
// //           <span className="h-3 w-px bg-white/20" aria-hidden="true" />
// //           <span className="flex items-center gap-1.5"><Clock size={13} aria-hidden="true" />{readTime(blog.excerpt)} min read</span>
// //         </div>
// //         <span className={`${btnBase} bg-white text-[#0d2a56] group-hover:bg-[#eccd76]`}>
// //           Read article
// //           <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
// //         </span>
// //       </div>
// //     </div>
// //   </motion.article>
// // );

// // /* ─── Blog card ─── */
// // const BlogCard = ({ blog, onClick, index }) => (
// //   <motion.article
// //     custom={index}
// //     variants={fadeUpCustom}
// //     initial="hidden"
// //     whileInView="visible"
// //     viewport={VIEW}
// //     onClick={onClick}
// //     onKeyDown={onActivateKeys(onClick)}
// //     role="link"
// //     tabIndex={0}
// //     aria-label={`Read article: ${blog.title}`}
// //     className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-300 hover:border-[#d1a125] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
// //   >
// //     <div className="relative h-[200px] overflow-hidden bg-slate-50">
// //       {blog.heroImage ? (
// //         <img
// //           src={blog.heroImage}
// //           alt=""
// //           loading="lazy"
// //           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
// //         />
// //       ) : (
// //         <div className="flex h-full w-full items-center justify-center" style={{ background: C.mist }}>
// //           <BookOpen size={32} style={{ color: "#c7d3e3" }} aria-hidden="true" />
// //         </div>
// //       )}
// //       {blog.category && (
// //         <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm" style={{ color: C.royal }}>
// //           {blog.category}
// //         </span>
// //       )}
// //     </div>

// //     <div className="flex flex-1 flex-col p-6">
// //       <h3 className="font-display line-clamp-2 text-[17px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0]" style={{ color: C.navy }}>
// //         {blog.title}
// //       </h3>
// //       {blog.excerpt && <p className="mb-5 mt-2.5 line-clamp-2 flex-1 text-[14px] leading-relaxed text-slate-500">{blog.excerpt}</p>}

// //       <div className="flex items-center justify-between border-t border-slate-100 pt-4">
// //         <div className="flex items-center gap-2.5 text-[12px] font-medium text-slate-400">
// //           <span className="flex items-center gap-1"><Calendar size={12} aria-hidden="true" />{fmtDate(blog.publishedAt)}</span>
// //           <span className="h-3 w-px bg-slate-200" aria-hidden="true" />
// //           <span className="flex items-center gap-1"><Clock size={12} aria-hidden="true" />{readTime(blog.excerpt)} min</span>
// //         </div>
// //         <span
// //           className="flex translate-x-1 items-center gap-1 text-[12px] font-bold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
// //           style={{ color: C.royal }}
// //         >
// //           Read <ChevronRight size={13} aria-hidden="true" />
// //         </span>
// //       </div>
// //     </div>
// //   </motion.article>
// // );

// // /* ─── Recent post row ─── */
// // const RecentRow = ({ blog, index, onClick }) => (
// //   <motion.div
// //     custom={index}
// //     variants={fadeUpCustom}
// //     initial="hidden"
// //     whileInView="visible"
// //     viewport={VIEW}
// //     onClick={onClick}
// //     onKeyDown={onActivateKeys(onClick)}
// //     role="link"
// //     tabIndex={0}
// //     aria-label={`Read article: ${blog.title}`}
// //     className="group flex cursor-pointer items-center gap-5 border-t border-slate-200 py-5 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
// //   >
// //     <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-md sm:h-24 sm:w-24" style={{ background: C.mist }}>
// //       {blog.heroImage ? (
// //         <img src={blog.heroImage} alt="" loading="lazy" className="h-full w-full object-cover" />
// //       ) : (
// //         <BookOpen size={22} style={{ color: "#c7d3e3" }} aria-hidden="true" />
// //       )}
// //     </div>
// //     <div className="min-w-0 flex-1">
// //       {blog.category && <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>{blog.category}</span>}
// //       <p className="font-display mt-0.5 line-clamp-2 text-[16px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0]" style={{ color: C.navy }}>
// //         {blog.title}
// //       </p>
// //       <div className="mt-2 flex items-center gap-3 text-[12px] text-slate-400">
// //         <span>{fmtDate(blog.publishedAt)}</span>
// //         <span className="h-2.5 w-px bg-slate-200" aria-hidden="true" />
// //         <span className="flex items-center gap-1"><Clock size={12} aria-hidden="true" />{readTime(blog.excerpt)} min</span>
// //       </div>
// //     </div>
// //     <ChevronRight size={16} className="flex-shrink-0 text-slate-300" aria-hidden="true" />
// //   </motion.div>
// // );

// // /* ─── Newsletter ─── */
// // function Newsletter() {
// //   const [email, setEmail] = useState("");
// //   const [subscribed, setSubscribed] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");

// //   const handleSubscribe = async (e) => {
// //     e?.preventDefault();
// //     if (loading) return;
// //     if (!email.trim()) {
// //       setError("Enter your email address.");
// //       return;
// //     }
// //     if (!isValidEmail(email.trim())) {
// //       setError("Enter a valid email address.");
// //       return;
// //     }
// //     setLoading(true);
// //     setError("");
// //     try {
// //       const { data } = await axios.post("/enquiry", { type: "newsletter", email: email.trim() });
// //       if (data.success) {
// //         setSubscribed(true);
// //         setEmail("");
// //         setTimeout(() => setSubscribed(false), 4000);
// //       } else {
// //         setError(data.message || "Something went wrong. Please try again.");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setError("Failed to subscribe. Please try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <motion.div
// //       variants={fadeUp}
// //       initial="hidden"
// //       whileInView="visible"
// //       viewport={VIEW}
// //       className="relative overflow-hidden rounded-lg p-7 sm:p-10"
// //       style={{ background: C.navyDark }}
// //     >
// //       <StarOutline className="pointer-events-none absolute -bottom-20 -right-20 w-72 opacity-[0.12]" />
// //       <div className="relative z-10 grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
// //         <div>
// //           <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Stay updated</p>
// //           <h2 className="font-display mt-3 text-[26px] font-semibold leading-tight text-white sm:text-[32px]">
// //             Recruitment insights, delivered weekly
// //           </h2>
// //           <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-slate-300">
// //             Join HR leaders who read our digest every Thursday.
// //           </p>
// //         </div>

// //         <div>
// //           <AnimatePresence mode="wait">
// //             {subscribed ? (
// //               <motion.div
// //                 key="ok"
// //                 initial={{ opacity: 0, y: 8 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0 }}
// //                 role="status"
// //                 className="flex items-center gap-3 rounded-md border border-white/15 bg-white/5 px-5 py-4"
// //               >
// //                 <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full" style={{ background: C.gold }}>
// //                   <Check size={16} strokeWidth={3} color={C.navyDark} aria-hidden="true" />
// //                 </span>
// //                 <p className="text-[14.5px] font-semibold text-white">You're subscribed. Check your inbox.</p>
// //               </motion.div>
// //             ) : (
// //               <motion.form key="form" onSubmit={handleSubscribe} initial={{ opacity: 0 }} animate={{ opacity: 1 }} noValidate>
// //                 <div className="flex flex-col gap-2.5 sm:flex-row">
// //                   <label htmlFor="newsletter-email" className="sr-only">Email address</label>
// //                   <input
// //                     id="newsletter-email"
// //                     type="email"
// //                     value={email}
// //                     onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
// //                     placeholder="you@company.com"
// //                     aria-invalid={!!error}
// //                     aria-describedby={error ? "newsletter-error" : undefined}
// //                     className="flex-1 rounded-md border border-white/15 bg-white/5 px-5 py-3.5 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#d1a125]"
// //                   />
// //                   <button type="submit" disabled={loading} className={`${btnBase} flex-shrink-0`} style={{ background: C.gold, color: C.navyDark }}>
// //                     <Sheen />
// //                     <Send size={14} className="relative" aria-hidden="true" />
// //                     <span className="relative">{loading ? "Subscribing…" : "Subscribe"}</span>
// //                   </button>
// //                 </div>
// //                 {error && <p id="newsletter-error" role="alert" className="mt-2 text-[13px] text-red-300">{error}</p>}
// //               </motion.form>
// //             )}
// //           </AnimatePresence>
// //           <p className="mt-3 text-[12.5px] text-slate-500">No spam. Unsubscribe anytime.</p>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // /* ═══════════════════════════════
// //    PAGE
// // ═══════════════════════════════ */
// // export default function BlogPage() {
// //   const navigate = useNavigate();

// //   const [blogs, setBlogs] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [search, setSearch] = useState("");
// //   const [activeCategory, setActiveCategory] = useState("All");
// //   const [page, setPage] = useState(1);
// //   const [totalPages, setTotalPages] = useState(1);
// //   const [totalCount, setTotalCount] = useState(0);
// //   const [categories, setCategories] = useState(["All"]);
// //   const searchTimeout = useRef();

// //   const fetchBlogs = async ({ pg = 1, cat = "All", q = "" } = {}) => {
// //     setLoading(true);
// //     try {
// //       const params = { page: pg, limit: 9 };
// //       if (q) params.search = q;
// //       if (cat !== "All") params.category = cat;

// //       const { data } = await axios.get(API, { params });
// //       setBlogs(data.blogs);
// //       setTotalPages(data.totalPages);
// //       setTotalCount(data.total ?? data.blogs.length);

// //       // Category chips are seeded from the unfiltered list on first load.
// //       // If the backend later exposes a dedicated categories endpoint,
// //       // swap this for that call so chips aren't limited to page 1.
// //       if (cat === "All" && !q && categories.length === 1) {
// //         const cats = ["All", ...new Set(data.blogs.map((b) => b.category).filter(Boolean))];
// //         setCategories(cats);
// //       }
// //     } catch (err) {
// //       console.error(err);
// //     }
// //     setLoading(false);
// //   };

// //   useEffect(() => {
// //     fetchBlogs({ pg: page, cat: activeCategory, q: search });
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [page, activeCategory]);

// //   useEffect(() => {
// //     clearTimeout(searchTimeout.current);
// //     searchTimeout.current = setTimeout(() => {
// //       setPage(1);
// //       fetchBlogs({ pg: 1, cat: activeCategory, q: search });
// //     }, 350);
// //     return () => clearTimeout(searchTimeout.current);
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [search]);

// //   const handleTopicClick = (topicName) => {
// //     setActiveCategory("All");
// //     setSearch(topicName);
// //   };

// //   const featured = blogs[0];
// //   const rest = blogs.slice(1);
// //   const recentPosts = blogs.slice(0, 4);
// //   const isDefaultView = !search && activeCategory === "All" && page === 1;
// //   const showFeatured = isDefaultView && !!featured;
// //   const gridBlogs = search || activeCategory !== "All" || page > 1 ? blogs : rest;

// //   return (
// //     <MotionConfig reducedMotion="user">
// //       <div className="min-h-screen bg-white font-body antialiased selection:bg-[#d1a125]/30">
// //         {/* spacer={false}: the hero below adds its own top padding, so no white gap */}
// //         <Navbar spacer={false} />

// //         {/* ── HERO ── */}
// //         <section
// //           className="relative overflow-hidden pb-12 sm:pb-14"
// //           style={{
// //             background: C.navyDark,
// //             paddingTop: "calc(var(--header-h, 108px) + 40px)",
// //           }}
// //         >
// //           <StarOutline className="pointer-events-none absolute -right-[14%] top-1/2 w-[680px] -translate-y-1/2 opacity-[0.12]" />
// //           <Container className="relative z-10">
// //             <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
// //               <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13.5px] text-slate-400">
// //                 <a href="/" className="transition-colors hover:text-white">Home</a>
// //                 <ChevronRight size={14} aria-hidden="true" />
// //                 <span className="text-white" aria-current="page">Insights</span>
// //               </motion.nav>

// //               <h1 className="font-display max-w-[18ch] text-white font-semibold tracking-[-0.02em] leading-[1.05] text-[38px] sm:text-[54px] xl:text-[62px]">
// //                 {["Expert insights on", "global recruitment"].map((t) => (
// //                   <span key={t} className="block overflow-hidden pb-[0.1em]">
// //                     <motion.span className="block" variants={lineReveal}>{t}</motion.span>
// //                   </span>
// //                 ))}
// //               </h1>

// //               <motion.p variants={fadeUp} className="mt-5 max-w-[54ch] text-[16.5px] leading-[1.7] text-slate-300">
// //                 Industry trends, hiring strategies and workforce intelligence from Kuwait's
// //                 manpower recruitment specialists.
// //               </motion.p>

// //               <motion.div variants={fadeUp} className="relative mt-6 max-w-lg">
// //                 <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
// //                 <label htmlFor="blog-search" className="sr-only">Search articles</label>
// //                 <input
// //                   id="blog-search"
// //                   value={search}
// //                   onChange={(e) => setSearch(e.target.value)}
// //                   placeholder="Search articles…"
// //                   className="w-full rounded-md border border-white/15 bg-white/5 py-3.5 pl-11 pr-11 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#d1a125]"
// //                 />
// //                 {search && (
// //                   <button
// //                     onClick={() => setSearch("")}
// //                     aria-label="Clear search"
// //                     className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
// //                   >
// //                     <X size={13} aria-hidden="true" />
// //                   </button>
// //                 )}
// //               </motion.div>

// //               <motion.ul variants={stagger(0.08)} className="mt-6 flex flex-wrap gap-2.5">
// //                 {[
// //                   { icon: BookOpen, label: `${totalCount || "—"} articles` },
// //                   { icon: RefreshCw, label: "Updated weekly" },
// //                 ].map(({ icon: Icon, label }) => (
// //                   <motion.li
// //                     key={label}
// //                     variants={fadeUp}
// //                     className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-semibold text-slate-300"
// //                   >
// //                     <Icon size={13} style={{ color: C.gold }} aria-hidden="true" />
// //                     {label}
// //                   </motion.li>
// //                 ))}
// //               </motion.ul>
// //             </motion.div>
// //           </Container>
// //           <motion.div
// //             className="absolute inset-x-0 bottom-0 h-px origin-left"
// //             style={{ background: `linear-gradient(90deg, ${C.gold}, rgba(209,161,37,0))` }}
// //             initial={{ scaleX: 0 }}
// //             animate={{ scaleX: 1 }}
// //             transition={{ delay: 1, duration: 1.4, ease: EASE }}
// //           />
// //         </section>

// //         {/* ── STICKY CATEGORY FILTER (sits just below the fixed navbar) ── */}
// //         <nav
// //           aria-label="Filter articles by category"
// //           className="sticky z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md"
// //           style={{ top: "var(--header-h, 0px)" }}
// //         >
// //           <Container>
// //             <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto py-3">
// //               {categories.map((cat) => {
// //                 const on = cat === activeCategory;
// //                 return (
// //                   <button
// //                     key={cat}
// //                     onClick={() => { setActiveCategory(cat); setPage(1); }}
// //                     aria-pressed={on}
// //                     className="shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
// //                     style={{ background: on ? C.navy : "#f1f5f9", color: on ? "#fff" : "#64748b" }}
// //                   >
// //                     {cat}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </Container>
// //         </nav>

// //         {/* ── FEATURED ── */}
// //         {showFeatured && !loading && (
// //           <section className="bg-white pb-4 pt-10 sm:pt-12" aria-labelledby="featured-heading">
// //             <Container>
// //               <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Featured</p>
// //               <h2 id="featured-heading" className="font-display mt-2 text-[26px] font-semibold" style={{ color: C.navy }}>Editor's pick</h2>
// //               <div className="mt-6">
// //                 <HeroCard blog={featured} onClick={() => navigate(`/blog/${featured.slug}`)} />
// //               </div>
// //             </Container>
// //           </section>
// //         )}

// //         {/* ── ARTICLE GRID ── */}
// //         <section className="bg-white pb-14 pt-8" aria-label="Articles">
// //           <Container>
// //             {!loading && gridBlogs.length > 0 && (
// //               <div className="mb-6 flex items-end justify-between gap-4">
// //                 <div>
// //                   <p className="text-[13px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>
// //                     {search ? "Results" : activeCategory !== "All" ? activeCategory : "All articles"}
// //                   </p>
// //                   <h2 className="font-display mt-1.5 text-[24px] font-semibold" style={{ color: C.navy }}>
// //                     {search ? `Results for "${search}"` : isDefaultView ? "Latest articles" : activeCategory}
// //                   </h2>
// //                 </div>
// //                 <span className="flex-shrink-0 text-[13px] font-medium text-slate-400">
// //                   {gridBlogs.length} article{gridBlogs.length !== 1 ? "s" : ""}
// //                 </span>
// //               </div>
// //             )}

// //             {loading && (
// //               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading articles">
// //                 {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
// //               </div>
// //             )}

// //             {!loading && blogs.length === 0 && (
// //               <div className="flex flex-col items-center justify-center py-20 text-center">
// //                 <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-md" style={{ background: C.mist }}>
// //                   <BookOpen size={28} style={{ color: "#c7d3e3" }} aria-hidden="true" />
// //                 </span>
// //                 <h3 className="font-display text-[20px] font-semibold" style={{ color: C.navy }}>No articles found</h3>
// //                 <p className="mt-2 max-w-xs text-[14px] text-slate-500">
// //                   {search ? `No results for "${search}". Try a different search term.` : "Check back soon for new articles."}
// //                 </p>
// //                 {(search || activeCategory !== "All") && (
// //                   <button
// //                     onClick={() => { setSearch(""); setActiveCategory("All"); }}
// //                     className={`${btnBase} mt-6 text-white`}
// //                     style={{ background: C.navy }}
// //                   >
// //                     <Sheen />
// //                     <span className="relative">Clear filters</span>
// //                   </button>
// //                 )}
// //               </div>
// //             )}

// //             <AnimatePresence mode="wait">
// //               {!loading && gridBlogs.length > 0 && (
// //                 <motion.div
// //                   key={activeCategory + search + page}
// //                   initial={{ opacity: 0, y: 10 }}
// //                   animate={{ opacity: 1, y: 0 }}
// //                   exit={{ opacity: 0, y: -8 }}
// //                   transition={{ duration: 0.35, ease: EASE }}
// //                   className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
// //                 >
// //                   {gridBlogs.map((blog, i) => (
// //                     <BlogCard key={blog._id} blog={blog} index={i} onClick={() => navigate(`/blog/${blog.slug}`)} />
// //                   ))}
// //                 </motion.div>
// //               )}
// //             </AnimatePresence>

// //             {!loading && totalPages > 1 && (
// //               <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
// //                 <button
// //                   onClick={() => setPage((p) => Math.max(1, p - 1))}
// //                   disabled={page === 1}
// //                   aria-label="Previous page"
// //                   className="flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-[14px] font-semibold text-slate-600 transition-colors hover:border-[#0d2a56] disabled:cursor-not-allowed disabled:opacity-40"
// //                 >
// //                   <ChevronLeft size={14} aria-hidden="true" /> Prev
// //                 </button>
// //                 {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
// //                   <button
// //                     key={p}
// //                     onClick={() => setPage(p)}
// //                     aria-current={p === page ? "page" : undefined}
// //                     aria-label={`Page ${p}`}
// //                     className="h-10 w-10 rounded-md text-[14px] font-bold transition-colors"
// //                     style={{ background: p === page ? C.navy : "#fff", color: p === page ? "#fff" : "#64748b", border: p === page ? "none" : "1px solid #cbd5e1" }}
// //                   >
// //                     {p}
// //                   </button>
// //                 ))}
// //                 <button
// //                   onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
// //                   disabled={page === totalPages}
// //                   aria-label="Next page"
// //                   className="flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-[14px] font-semibold text-slate-600 transition-colors hover:border-[#0d2a56] disabled:cursor-not-allowed disabled:opacity-40"
// //                 >
// //                   Next <ChevronRight size={14} aria-hidden="true" />
// //                 </button>
// //               </nav>
// //             )}
// //           </Container>
// //         </section>

// //         {/* ── NEWSLETTER ── */}
// //         <section className="py-14" style={{ background: C.mist }} aria-label="Newsletter signup">
// //           <Container>
// //             <Newsletter />
// //           </Container>
// //         </section>

// //         {/* ── TRENDING TOPICS ── */}
// //         <section className="bg-white py-14" aria-labelledby="trending-heading">
// //           <Container>
// //             <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Quick reads</p>
// //             <h2 id="trending-heading" className="font-display mt-2 text-[26px] font-semibold" style={{ color: C.navy }}>Trending topics</h2>
// //             <div className="scrollbar-hide mt-6 flex gap-3 overflow-x-auto pb-2">
// //               {TRENDING_TOPICS.map((topic, i) => {
// //                 const Icon = topic.icon;
// //                 return (
// //                   <motion.button
// //                     key={topic.name}
// //                     custom={i}
// //                     variants={fadeUpCustom}
// //                     initial="hidden"
// //                     whileInView="visible"
// //                     viewport={VIEW}
// //                     onClick={() => handleTopicClick(topic.name)}
// //                     className="group flex min-w-[168px] flex-shrink-0 flex-col gap-1.5 rounded-md border border-slate-200 px-5 py-5 text-left transition-colors duration-300 hover:border-[#d1a125] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
// //                   >
// //                     <Icon size={19} className="mb-0.5 text-slate-300 transition-colors duration-300 group-hover:text-[#1d4fa0]" aria-hidden="true" />
// //                     <p className="text-[14.5px] font-semibold transition-colors duration-300" style={{ color: C.navy }}>{topic.name}</p>
// //                     <p className="text-[12px] text-slate-400">{topic.count}</p>
// //                   </motion.button>
// //                 );
// //               })}
// //             </div>
// //           </Container>
// //         </section>

// //         {/* ── RECENT POSTS ── */}
// //         {!loading && recentPosts.length > 0 && isDefaultView && (
// //           <section className="py-14" style={{ background: C.mist }} aria-labelledby="recent-heading">
// //             <Container>
// //               <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Recent</p>
// //               <h2 id="recent-heading" className="font-display mt-2 text-[26px] font-semibold" style={{ color: C.navy }}>Latest from the blog</h2>
// //               <div className="mx-auto mt-6 max-w-4xl">
// //                 {recentPosts.map((blog, i) => (
// //                   <RecentRow key={blog._id} blog={blog} index={i} onClick={() => navigate(`/blog/${blog.slug}`)} />
// //                 ))}
// //               </div>
// //             </Container>
// //           </section>
// //         )}

// //         {/* ── CTA ── */}
// //         {!loading && blogs.length > 0 && (
// //           <section className="relative overflow-hidden bg-white py-14">
// //             <Container>
// //               <motion.div
// //                 variants={fadeUp}
// //                 initial="hidden"
// //                 whileInView="visible"
// //                 viewport={VIEW}
// //                 className="relative overflow-hidden rounded-lg px-8 py-10 text-center sm:p-12"
// //                 style={{ background: C.navyDark }}
// //               >
// //                 <StarOutline className="pointer-events-none absolute -left-20 -top-20 w-72 opacity-[0.12]" />
// //                 <div className="relative z-10">
// //                   <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Partner with us</p>
// //                   <h2 className="font-display mx-auto mt-4 max-w-2xl text-[28px] font-semibold leading-tight text-white sm:text-[38px]">
// //                     Ready to build your team in Kuwait?
// //                   </h2>
// //                   <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
// //                     Talk to our specialists and design the right hiring strategy for your business.
// //                   </p>
// //                   <div className="mt-7 flex flex-wrap justify-center gap-4">
// //                     <button onClick={() => navigate("/quote")} className={`${btnBase}`} style={{ background: C.gold, color: C.navyDark }}>
// //                       <Sheen />
// //                       <span className="relative">Get free quote</span>
// //                     </button>
// //                     <button onClick={() => navigate("/contact")} className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5`}>
// //                       Request manpower
// //                       <ArrowRight size={15} aria-hidden="true" />
// //                     </button>
// //                   </div>
// //                 </div>
// //               </motion.div>
// //             </Container>
// //           </section>
// //         )}

// //         <Footer />
// //         <style>{`
// //           @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
// //           .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
// //           .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
// //           .scrollbar-hide::-webkit-scrollbar { display: none; }
// //           .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
// //         `}</style>
// //       </div>
// //     </MotionConfig>
// //   );
// // }

// // // import { useState, useEffect, useRef } from "react";
// // // import { motion, AnimatePresence, MotionConfig } from "framer-motion";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "../Axios/Axios";
// // // import {
// // //   Search, BookOpen, ArrowRight, Clock, Send, Globe, Users,
// // //   FileText, Lightbulb, Calendar, ChevronRight, ChevronLeft,
// // //   RefreshCw, TrendingUp, Brain, BarChart2, X, Check,
// // // } from "lucide-react";
// // // import Navbar from "../components/layout/Navbar";
// // // import Footer from "../components/layout/Footer";
// // // import Container from "../components/ui/Container";

// // // const API = "/blog";
// // // const PAGE_SIZE = 9;

// // // /* ─── Brand palette ─── */
// // // const C = {
// // //   navy: "#0d2a56",
// // //   navyDark: "#081a38",
// // //   royal: "#1d4fa0",
// // //   gold: "#d1a125",
// // //   goldLight: "#eccd76",
// // //   mist: "#f3f6fb",
// // // };

// // // /* ─── Layout tokens (single source of truth for responsive spacing) ─── */
// // // /**
// // //  * HERO_PAD: the navbar is rendered in normal document flow, so the hero only needs
// // //  * its own comfortable padding. If you later make the navbar fixed/overlaying,
// // //  * swap this for:
// // //  *   "pt-[calc(var(--header-h,96px)+1.5rem)] sm:pt-[calc(var(--header-h,108px)+2.5rem)] pb-10 sm:pb-14 lg:pb-16"
// // //  */
// // // const HERO_PAD = "pt-10 pb-10 sm:pt-12 sm:pb-12 lg:pt-14 lg:pb-14 xl:pt-16 xl:pb-16";
// // // /** Sticky filter bar offset: Navbar publishes --header-h (cert bar + navbar height) so the bar docks right under the fixed header. */
// // // const STICKY_TOP = "var(--header-h, 0px)";
// // // const SECTION_Y = "py-10 sm:py-12 lg:py-14 xl:py-16";
// // // const GRID_GAP = "gap-5 sm:gap-6 lg:gap-6 xl:gap-8";

// // // const EASE = [0.22, 1, 0.36, 1];
// // // const VIEW = { once: true, margin: "-60px" };
// // // const fadeUp = {
// // //   hidden: { opacity: 0, y: 20 },
// // //   visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
// // // };
// // // const fadeUpCustom = {
// // //   hidden: { opacity: 0, y: 24 },
// // //   visible: (i = 0) => ({
// // //     opacity: 1, y: 0,
// // //     transition: { duration: 0.55, ease: EASE, delay: Math.min(i, 6) * 0.06 },
// // //   }),
// // // };
// // // const stagger = (gap = 0.08, delay = 0) => ({
// // //   hidden: {},
// // //   visible: { transition: { staggerChildren: gap, delayChildren: delay } },
// // // });
// // // const lineReveal = {
// // //   hidden: { y: "105%" },
// // //   visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
// // // };

// // // const btnBase =
// // //   "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-5 py-3 text-[14px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-6 sm:py-3.5 sm:text-[15px] xl:px-7 xl:py-4 xl:text-[16px]";
// // // const Sheen = () => (
// // //   <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
// // // );

// // // const onActivateKeys = (handler) => (e) => {
// // //   if (e.key === "Enter" || e.key === " ") {
// // //     e.preventDefault();
// // //     handler();
// // //   }
// // // };

// // // const starPoints = (cx, cy, R, r) =>
// // //   Array.from({ length: 10 }, (_, i) => {
// // //     const a = -Math.PI / 2 + (i * Math.PI) / 5;
// // //     const rad = i % 2 ? r : R;
// // //     return `${cx + rad * Math.cos(a)},${cy + rad * Math.sin(a)}`;
// // //   }).join(" ");

// // // function StarOutline({ className }) {
// // //   return (
// // //     <div className={className} aria-hidden="true">
// // //       <motion.svg
// // //         viewBox="0 0 200 200"
// // //         fill="none"
// // //         className="h-auto w-full"
// // //         animate={{ rotate: 360 }}
// // //         transition={{ duration: 160, ease: "linear", repeat: Infinity }}
// // //       >
// // //         {[[95, 38], [72, 29], [49, 20]].map(([R, r], i) => (
// // //           <motion.polygon
// // //             key={R}
// // //             points={starPoints(100, 100, R, r)}
// // //             stroke={C.gold}
// // //             strokeWidth="0.5"
// // //             strokeLinejoin="round"
// // //             initial={{ pathLength: 0, opacity: 0 }}
// // //             whileInView={{ pathLength: 1, opacity: 1 }}
// // //             viewport={{ once: true }}
// // //             transition={{ duration: 2.2, delay: 0.3 + i * 0.35, ease: EASE }}
// // //           />
// // //         ))}
// // //       </motion.svg>
// // //     </div>
// // //   );
// // // }

// // // const TRENDING_TOPICS = [
// // //   { icon: Globe, name: "Overseas Deployment", count: "8 articles" },
// // //   { icon: Users, name: "Mass Hiring", count: "5 articles" },
// // //   { icon: FileText, name: "Visa Processing", count: "6 articles" },
// // //   { icon: Search, name: "Executive Search", count: "4 articles" },
// // //   { icon: Lightbulb, name: "HR Strategy", count: "9 articles" },
// // //   { icon: TrendingUp, name: "Retention", count: "7 articles" },
// // //   { icon: Brain, name: "AI in Hiring", count: "3 articles" },
// // //   { icon: BarChart2, name: "Market Trends", count: "5 articles" },
// // // ];

// // // /* ─── Helpers ─── */
// // // const readTime = (content = "") => Math.max(1, Math.ceil(content.split(/\s+/).length / 200));
// // // const fmtDate = (d) =>
// // //   d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";
// // // const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

// // // /* Compact page list: 1 … 4 5 6 … 12 */
// // // const getPageItems = (current, total) => {
// // //   if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
// // //   const items = [1];
// // //   const start = Math.max(2, current - 1);
// // //   const end = Math.min(total - 1, current + 1);
// // //   if (start > 2) items.push("…l");
// // //   for (let p = start; p <= end; p++) items.push(p);
// // //   if (end < total - 1) items.push("…r");
// // //   items.push(total);
// // //   return items;
// // // };

// // // /* Reusable section heading */
// // // const SectionHeading = ({ eyebrow, title, id }) => (
// // //   <>
// // //     <p className="text-[12.5px] font-bold uppercase tracking-wider sm:text-[13px] xl:text-[14px]" style={{ color: C.gold }}>
// // //       {eyebrow}
// // //     </p>
// // //     <h2
// // //       id={id}
// // //       className="font-display mt-1.5 text-[22px] font-semibold leading-tight sm:mt-2 sm:text-[26px] lg:text-[30px] xl:text-[34px]"
// // //       style={{ color: C.navy }}
// // //     >
// // //       {title}
// // //     </h2>
// // //   </>
// // // );

// // // /* ─── Skeletons ─── */
// // // const SkeletonCard = () => (
// // //   <div className="animate-pulse overflow-hidden rounded-lg border border-slate-200 bg-white">
// // //     <div className="h-44 bg-slate-100 sm:h-48" />
// // //     <div className="space-y-3 p-5 sm:p-6">
// // //       <div className="h-3 w-24 rounded-full bg-slate-100" />
// // //       <div className="h-5 rounded bg-slate-100" />
// // //       <div className="h-4 w-5/6 rounded bg-slate-100" />
// // //     </div>
// // //   </div>
// // // );

// // // /* ─── Featured post ─── */
// // // const HeroCard = ({ blog, onClick }) => (
// // //   <motion.article
// // //     variants={fadeUp}
// // //     initial="hidden"
// // //     whileInView="visible"
// // //     viewport={VIEW}
// // //     onClick={onClick}
// // //     onKeyDown={onActivateKeys(onClick)}
// // //     role="link"
// // //     tabIndex={0}
// // //     aria-label={`Read featured article: ${blog.title}`}
// // //     className="group relative min-h-[360px] cursor-pointer overflow-hidden rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:min-h-[420px] lg:min-h-[440px] xl:min-h-[480px]"
// // //     style={{ background: C.navyDark }}
// // //   >
// // //     {blog.heroImage && (
// // //       <img
// // //         src={blog.heroImage}
// // //         alt=""
// // //         className="absolute inset-0 h-full w-full object-cover opacity-40 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-35"
// // //       />
// // //     )}
// // //     <div className="absolute inset-0 bg-gradient-to-t from-[#081a38] via-[#081a38]/60 to-transparent" />
// // //     <StarOutline className="pointer-events-none absolute -right-12 -top-12 w-44 opacity-[0.12] sm:-right-16 sm:-top-16 sm:w-64" />

// // //     <div className="relative flex min-h-[360px] flex-col justify-end p-5 sm:min-h-[420px] sm:p-8 lg:min-h-[440px] lg:p-10 xl:min-h-[480px] xl:p-12">
// // //       <div className="mb-4 flex flex-wrap items-center gap-2.5 sm:gap-3">
// // //         <span
// // //           className="inline-flex items-center rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider xl:text-[12px]"
// // //           style={{ background: C.gold, color: C.navyDark }}
// // //         >
// // //           Featured
// // //         </span>
// // //         {blog.category && (
// // //           <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/75 xl:text-[12px]">
// // //             {blog.category}
// // //           </span>
// // //         )}
// // //       </div>

// // //       <h3 className="font-display max-w-2xl text-[24px] font-semibold leading-[1.15] text-white sm:text-[32px] lg:text-[38px] xl:max-w-3xl xl:text-[44px]">
// // //         {blog.title}
// // //       </h3>
// // //       {blog.excerpt && (
// // //         <p className="mt-3 line-clamp-2 max-w-xl text-[14px] leading-relaxed text-slate-300 sm:text-[15px] xl:max-w-2xl xl:text-[17px]">
// // //           {blog.excerpt}
// // //         </p>
// // //       )}

// // //       <div className="mt-5 flex flex-wrap items-center justify-between gap-4 sm:mt-6 xl:mt-7">
// // //         <div className="flex items-center gap-3 text-[12.5px] font-medium text-slate-400 sm:gap-4 sm:text-[13px] xl:text-[14px]">
// // //           <span className="flex items-center gap-1.5">
// // //             <Calendar size={13} aria-hidden="true" />
// //             {fmtDate(blog.publishedAt)}
// //           </span>
// //           <span className="h-3 w-px bg-white/20" aria-hidden="true" />
// //           <span className="flex items-center gap-1.5">
// //             <Clock size={13} aria-hidden="true" />
// //             {readTime(blog.excerpt)} min read
// //           </span>
// //         </div>
// //         <span className={`${btnBase} bg-white text-[#0d2a56] group-hover:bg-[#eccd76]`}>
// //           Read article
// //           <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
// //         </span>
// //       </div>
// //     </div>
// //   </motion.article>
// // );

// // /* ─── Blog card ─── */
// // const BlogCard = ({ blog, onClick, index }) => (
// //   <motion.article
// //     custom={index}
// //     variants={fadeUpCustom}
// //     initial="hidden"
// //     whileInView="visible"
// //     viewport={VIEW}
// //     onClick={onClick}
// //     onKeyDown={onActivateKeys(onClick)}
// //     role="link"
// //     tabIndex={0}
// //     aria-label={`Read article: ${blog.title}`}
// //     className="group flex cursor-pointer flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-300 hover:border-[#d1a125] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
// //   >
// //     <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
// //       {blog.heroImage ? (
// //         <img
// //           src={blog.heroImage}
// //           alt=""
// //           loading="lazy"
// //           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
// //         />
// //       ) : (
// //         <div className="flex h-full w-full items-center justify-center" style={{ background: C.mist }}>
// //           <BookOpen size={32} style={{ color: "#c7d3e3" }} aria-hidden="true" />
// //         </div>
// //       )}
// //       {blog.category && (
// //         <span
// //           className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm sm:left-4 sm:top-4 xl:text-[11px]"
// //           style={{ color: C.royal }}
// //         >
// //           {blog.category}
// //         </span>
// //       )}
// //     </div>

// //     <div className="flex flex-1 flex-col p-5 sm:p-6 xl:p-7">
// //       <h3
// //         className="font-display line-clamp-2 text-[16.5px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0] sm:text-[17px] lg:text-[18px] xl:text-[20px]"
// //         style={{ color: C.navy }}
// //       >
// //         {blog.title}
// //       </h3>
// //       {blog.excerpt && (
// //         <p className="mb-4 mt-2.5 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-slate-500 sm:mb-5 sm:text-[14px] xl:text-[15.5px]">
// //           {blog.excerpt}
// //         </p>
// //       )}

// //       <div className="flex items-center justify-between border-t border-slate-100 pt-4">
// //         <div className="flex items-center gap-2.5 text-[12px] font-medium text-slate-400 xl:text-[13px]">
// //           <span className="flex items-center gap-1">
// //             <Calendar size={12} aria-hidden="true" />
// //             {fmtDate(blog.publishedAt)}
// //           </span>
// //           <span className="h-3 w-px bg-slate-200" aria-hidden="true" />
// //           <span className="flex items-center gap-1">
// //             <Clock size={12} aria-hidden="true" />
// //             {readTime(blog.excerpt)} min
// //           </span>
// //         </div>
// //         <span
// //           className="hidden translate-x-1 items-center gap-1 text-[12px] font-bold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:flex xl:text-[13px]"
// //           style={{ color: C.royal }}
// //         >
// //           Read <ChevronRight size={13} aria-hidden="true" />
// //         </span>
// //       </div>
// //     </div>
// //   </motion.article>
// // );

// // /* ─── Recent post row ─── */
// // const RecentRow = ({ blog, index, onClick }) => (
// //   <motion.div
// //     custom={index}
// //     variants={fadeUpCustom}
// //     initial="hidden"
// //     whileInView="visible"
// //     viewport={VIEW}
// //     onClick={onClick}
// //     onKeyDown={onActivateKeys(onClick)}
// //     role="link"
// //     tabIndex={0}
// //     aria-label={`Read article: ${blog.title}`}
// //     className="group flex cursor-pointer items-center gap-4 border-t border-slate-200 py-4 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0] sm:gap-5 sm:py-4 xl:py-5"
// //   >
// //     <div
// //       className="flex h-16 w-16 flex-shrink-0 items-center justify-center overflow-hidden rounded-md sm:h-20 sm:w-20 xl:h-24 xl:w-24"
// //       style={{ background: C.mist }}
// //     >
// //       {blog.heroImage ? (
// //         <img src={blog.heroImage} alt="" loading="lazy" className="h-full w-full object-cover" />
// //       ) : (
// //         <BookOpen size={22} style={{ color: "#c7d3e3" }} aria-hidden="true" />
// //       )}
// //     </div>
// //     <div className="min-w-0 flex-1">
// //       {blog.category && (
// //         <span className="text-[10.5px] font-bold uppercase tracking-wider sm:text-[11px] xl:text-[12px]" style={{ color: C.gold }}>
// //           {blog.category}
// //         </span>
// //       )}
// //       <p
// //         className="font-display mt-0.5 line-clamp-2 text-[15px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0] sm:text-[16px] xl:text-[18px]"
// //         style={{ color: C.navy }}
// //       >
// //         {blog.title}
// //       </p>
// //       <div className="mt-1.5 flex items-center gap-3 text-[12px] text-slate-400 sm:mt-2 xl:text-[13px]">
// //         <span>{fmtDate(blog.publishedAt)}</span>
// //         <span className="h-2.5 w-px bg-slate-200" aria-hidden="true" />
// //         <span className="flex items-center gap-1">
// //           <Clock size={12} aria-hidden="true" />
// //           {readTime(blog.excerpt)} min
// //         </span>
// //       </div>
// //     </div>
// //     <ChevronRight size={16} className="flex-shrink-0 text-slate-300" aria-hidden="true" />
// //   </motion.div>
// // );

// // /* ─── Newsletter ─── */
// // function Newsletter() {
// //   const [email, setEmail] = useState("");
// //   const [subscribed, setSubscribed] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const resetTimer = useRef();

// //   useEffect(() => () => clearTimeout(resetTimer.current), []);

// //   const handleSubscribe = async (e) => {
// //     e?.preventDefault();
// //     if (loading) return;
// //     const value = email.trim();
// //     if (!value) return setError("Enter your email address.");
// //     if (!isValidEmail(value)) return setError("Enter a valid email address.");

// //     setLoading(true);
// //     setError("");
// //     try {
// //       const { data } = await axios.post("/enquiry", { type: "newsletter", email: value });
// //       if (data.success) {
// //         setSubscribed(true);
// //         setEmail("");
// //         resetTimer.current = setTimeout(() => setSubscribed(false), 4000);
// //       } else {
// //         setError(data.message || "Something went wrong. Please try again.");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       setError("Failed to subscribe. Please try again.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <motion.div
// //       variants={fadeUp}
// //       initial="hidden"
// //       whileInView="visible"
// //       viewport={VIEW}
// //       className="relative overflow-hidden rounded-lg p-6 sm:p-8 lg:p-9 xl:p-12"
// //       style={{ background: C.navyDark }}
// //     >
// //       <StarOutline className="pointer-events-none absolute -bottom-16 -right-16 w-52 opacity-[0.12] sm:-bottom-20 sm:-right-20 sm:w-72" />
// //       <div className="relative z-10 grid items-center gap-6 lg:grid-cols-2 lg:gap-10 xl:gap-14">
// //         <div>
// //           <p className="text-[12px] font-bold uppercase tracking-widest text-slate-400 sm:text-[13px] xl:text-[14px]">Stay updated</p>
// //           <h2 className="font-display mt-2.5 text-[24px] font-semibold leading-tight text-white sm:mt-3 sm:text-[28px] lg:text-[32px] xl:text-[38px]">
// //             Recruitment insights, delivered weekly
// //           </h2>
// //           <p className="mt-3 max-w-[42ch] text-[14px] leading-relaxed text-slate-300 sm:text-[14.5px] xl:max-w-[46ch] xl:text-[16.5px]">
// //             Join HR leaders who read our digest every Thursday.
// //           </p>
// //         </div>

// //         <div>
// //           <AnimatePresence mode="wait">
// //             {subscribed ? (
// //               <motion.div
// //                 key="ok"
// //                 initial={{ opacity: 0, y: 8 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //                 exit={{ opacity: 0 }}
// //                 role="status"
// //                 className="flex items-center gap-3 rounded-md border border-white/15 bg-white/5 px-4 py-3.5 sm:px-5 sm:py-4"
// //               >
// //                 <span
// //                   className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full"
// //                   style={{ background: C.gold }}
// //                 >
// //                   <Check size={16} strokeWidth={3} color={C.navyDark} aria-hidden="true" />
// //                 </span>
// //                 <p className="text-[14px] font-semibold text-white sm:text-[14.5px] xl:text-[16px]">You're subscribed. Check your inbox.</p>
// //               </motion.div>
// //             ) : (
// //               <motion.form key="form" onSubmit={handleSubscribe} initial={{ opacity: 0 }} animate={{ opacity: 1 }} noValidate>
// //                 <div className="flex flex-col gap-2.5 sm:flex-row">
// //                   <label htmlFor="newsletter-email" className="sr-only">Email address</label>
// //                   <input
// //                     id="newsletter-email"
// //                     type="email"
// //                     value={email}
// //                     onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
// //                     placeholder="you@company.com"
// //                     aria-invalid={!!error}
// //                     aria-describedby={error ? "newsletter-error" : undefined}
// //                     className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#d1a125] sm:px-5 sm:py-3.5 xl:text-[16px]"
// //                   />
// //                   <button
// //                     type="submit"
// //                     disabled={loading}
// //                     className={`${btnBase} flex-shrink-0`}
// //                     style={{ background: C.gold, color: C.navyDark }}
// //                   >
// //                     <Sheen />
// //                     <Send size={14} className="relative" aria-hidden="true" />
// //                     <span className="relative">{loading ? "Subscribing…" : "Subscribe"}</span>
// //                   </button>
// //                 </div>
// //                 {error && (
// //                   <p id="newsletter-error" role="alert" className="mt-2 text-[13px] text-red-300">
// //                     {error}
// //                   </p>
// //                 )}
// //               </motion.form>
// //             )}
// //           </AnimatePresence>
// //           <p className="mt-3 text-[12.5px] text-slate-500 xl:text-[13.5px]">No spam. Unsubscribe anytime.</p>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // /* ═══════════════════════════════
// //    PAGE
// // ═══════════════════════════════ */
// // export default function BlogPage() {
// //   const navigate = useNavigate();

// //   const [blogs, setBlogs] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [search, setSearch] = useState("");
// //   const [activeCategory, setActiveCategory] = useState("All");
// //   const [page, setPage] = useState(1);
// //   const [totalPages, setTotalPages] = useState(1);
// //   const [totalCount, setTotalCount] = useState(0);
// //   const [categories, setCategories] = useState(["All"]);

// //   const searchTimeout = useRef();
// //   const requestId = useRef(0);
// //   const searchMounted = useRef(false);

// //   const fetchBlogs = async ({ pg = 1, cat = "All", q = "" } = {}) => {
// //     const id = ++requestId.current; // ignore out-of-order responses
// //     setLoading(true);
// //     try {
// //       const params = { page: pg, limit: PAGE_SIZE };
// //       if (q) params.search = q;
// //       if (cat !== "All") params.category = cat;

// //       const { data } = await axios.get(API, { params });
// //       if (id !== requestId.current) return;

// //       setBlogs(data.blogs);
// //       setTotalPages(data.totalPages);
// //       setTotalCount(data.total ?? data.blogs.length);

// //       // Category chips are seeded from the first unfiltered load.
// //       // Swap for a dedicated categories endpoint when the backend exposes one.
// //       if (cat === "All" && !q) {
// //         setCategories((prev) =>
// //           prev.length === 1
// //             ? ["All", ...new Set(data.blogs.map((b) => b.category).filter(Boolean))]
// //             : prev
// //         );
// //       }
// //     } catch (err) {
// //       if (id !== requestId.current) return;
// //       console.error(err);
// //       setBlogs([]);
// //     } finally {
// //       if (id === requestId.current) setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchBlogs({ pg: page, cat: activeCategory, q: search });
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [page, activeCategory]);

// //   // Debounced search (skips the initial mount so we don't double-fetch)
// //   useEffect(() => {
// //     if (!searchMounted.current) {
// //       searchMounted.current = true;
// //       return;
// //     }
// //     clearTimeout(searchTimeout.current);
// //     searchTimeout.current = setTimeout(() => {
// //       if (page !== 1) setPage(1);
// //       else fetchBlogs({ pg: 1, cat: activeCategory, q: search });
// //     }, 350);
// //     return () => clearTimeout(searchTimeout.current);
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, [search]);

// //   // When the page changes via search reset, the [page] effect handles the fetch.

// //   const handleTopicClick = (topicName) => {
// //     setActiveCategory("All");
// //     setSearch(topicName);
// //   };

// //   const clearFilters = () => {
// //     setSearch("");
// //     setActiveCategory("All");
// //     setPage(1);
// //   };

// //   const featured = blogs[0];
// //   const rest = blogs.slice(1);
// //   const recentPosts = blogs.slice(0, 4);
// //   const isDefaultView = !search && activeCategory === "All" && page === 1;
// //   const showFeatured = isDefaultView && !!featured;
// //   const gridBlogs = isDefaultView ? rest : blogs;

// //   return (
// //     <MotionConfig reducedMotion="user">
// //       <div className="min-h-screen overflow-x-hidden bg-white font-body antialiased selection:bg-[#d1a125]/30">
// //         <Navbar />

// //         {/* ── HERO ── */}
// //         <section className={`relative overflow-hidden ${HERO_PAD}`} style={{ background: C.navyDark }}>
// //           <StarOutline className="pointer-events-none absolute -right-[35%] top-1/2 w-[340px] -translate-y-1/2 opacity-[0.12] sm:-right-[20%] sm:w-[480px] lg:-right-[14%] lg:w-[600px] xl:w-[680px]" />
// //           <Container className="relative z-10">
// //             <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
// //               <motion.nav
// //                 variants={fadeUp}
// //                 aria-label="Breadcrumb"
// //                 className="mb-4 flex items-center gap-2 text-[12.5px] text-slate-400 sm:mb-5 sm:text-[13px] xl:text-[14px]"
// //               >
// //                 <a href="/" className="transition-colors hover:text-white">Home</a>
// //                 <ChevronRight size={14} aria-hidden="true" />
// //                 <span className="text-white" aria-current="page">Insights</span>
// //               </motion.nav>

// //               <h1 className="font-display max-w-[18ch] text-[34px] font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-[46px] lg:text-[52px] xl:text-[60px]">
// //                 {["Expert insights on", "global recruitment"].map((t) => (
// //                   <span key={t} className="block overflow-hidden pb-[0.1em]">
// //                     <motion.span className="block" variants={lineReveal}>{t}</motion.span>
// //                   </span>
// //                 ))}
// //               </h1>

// //               <motion.p
// //                 variants={fadeUp}
// //                 className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-slate-300 sm:text-[16.5px] lg:text-[17px] xl:text-[18px]"
// //               >
// //                 Industry trends, hiring strategies and workforce intelligence from Kuwait's
// //                 manpower recruitment specialists.
// //               </motion.p>

// //               <motion.div variants={fadeUp} className="relative mt-5 max-w-lg sm:mt-6 xl:max-w-xl">
// //                 <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
// //                 <label htmlFor="blog-search" className="sr-only">Search articles</label>
// //                 <input
// //                   id="blog-search"
// //                   type="search"
// //                   value={search}
// //                   onChange={(e) => setSearch(e.target.value)}
// //                   placeholder="Search articles…"
// //                   className="w-full rounded-md border border-white/15 bg-white/5 py-3 pl-11 pr-11 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#d1a125] sm:py-3.5 xl:text-[16px] [&::-webkit-search-cancel-button]:hidden"
// //                 />
// //                 {search && (
// //                   <button
// //                     type="button"
// //                     onClick={() => setSearch("")}
// //                     aria-label="Clear search"
// //                     className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
// //                   >
// //                     <X size={13} aria-hidden="true" />
// //                   </button>
// //                 )}
// //               </motion.div>

// //               <motion.ul variants={stagger(0.08)} className="mt-5 flex flex-wrap gap-2 sm:gap-2.5">
// //                 {[
// //                   { icon: BookOpen, label: `${totalCount || "—"} articles` },
// //                   { icon: RefreshCw, label: "Updated weekly" },
// //                 ].map(({ icon: Icon, label }) => (
// //                   <motion.li
// //                     key={label}
// //                     variants={fadeUp}
// //                     className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[12px] font-semibold text-slate-300 sm:px-4 sm:py-2 sm:text-[13px] xl:text-[14px]"
// //                   >
// //                     <Icon size={13} style={{ color: C.gold }} aria-hidden="true" />
// //                     {label}
// //                   </motion.li>
// //                 ))}
// //               </motion.ul>
// //             </motion.div>
// //           </Container>
// //           <motion.div
// //             className="absolute inset-x-0 bottom-0 h-px origin-left"
// //             style={{ background: `linear-gradient(90deg, ${C.gold}, rgba(209,161,37,0))` }}
// //             initial={{ scaleX: 0 }}
// //             animate={{ scaleX: 1 }}
// //             transition={{ delay: 1, duration: 1.4, ease: EASE }}
// //           />
// //         </section>

// //         {/* ── STICKY CATEGORY FILTER ── */}
// //         <nav
// //           aria-label="Filter articles by category"
// //           className="sticky z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md"
// //           style={{ top: STICKY_TOP }}
// //         >
// //           <Container>
// //             <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto py-2.5 sm:py-3">
// //               {categories.map((cat) => {
// //                 const on = cat === activeCategory;
// //                 return (
// //                   <button
// //                     key={cat}
// //                     type="button"
// //                     onClick={() => { setActiveCategory(cat); setPage(1); }}
// //                     aria-pressed={on}
// //                     className="shrink-0 rounded-full px-3.5 py-1.5 text-[12.5px] font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0] sm:px-4 sm:py-2 sm:text-[13px] xl:px-5 xl:text-[14px]"
// //                     style={{ background: on ? C.navy : "#f1f5f9", color: on ? "#fff" : "#64748b" }}
// //                   >
// //                     {cat}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </Container>
// //         </nav>

// //         {/* ── FEATURED ── */}
// //         {showFeatured && !loading && (
// //           <section className="bg-white pb-2 pt-8 sm:pt-10 lg:pt-10 xl:pt-12" aria-labelledby="featured-heading">
// //             <Container>
// //               <SectionHeading eyebrow="Featured" title="Editor's pick" id="featured-heading" />
// //               <div className="mt-5 sm:mt-6">
// //                 <HeroCard blog={featured} onClick={() => navigate(`/blog/${featured.slug}`)} />
// //               </div>
// //             </Container>
// //           </section>
// //         )}

// //         {/* ── ARTICLE GRID ── */}
// //         <section className="bg-white pb-10 pt-8 sm:pb-12 lg:pb-14 xl:pb-16" aria-label="Articles">
// //           <Container>
// //             {!loading && gridBlogs.length > 0 && (
// //               <div className="mb-5 flex items-end justify-between gap-4 sm:mb-6">
// //                 <div className="min-w-0">
// //                   <p className="text-[12px] font-bold uppercase tracking-wider sm:text-[13px] xl:text-[14px]" style={{ color: C.gold }}>
// //                     {search ? "Results" : activeCategory !== "All" ? activeCategory : "All articles"}
// //                   </p>
// //                   <h2 className="font-display mt-1.5 truncate text-[22px] font-semibold sm:text-[24px] lg:text-[28px] xl:text-[32px]" style={{ color: C.navy }}>
// //                     {search ? `Results for "${search}"` : isDefaultView ? "Latest articles" : activeCategory}
// //                   </h2>
// //                 </div>
// //                 <span className="flex-shrink-0 text-[12.5px] font-medium text-slate-400 sm:text-[13px] xl:text-[14px]">
// //                   {gridBlogs.length} article{gridBlogs.length !== 1 ? "s" : ""}
// //                 </span>
// //               </div>
// //             )}

// //             {loading && (
// //               <div
// //                 className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${GRID_GAP}`}
// //                 aria-busy="true"
// //                 aria-label="Loading articles"
// //               >
// //                 {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
// //               </div>
// //             )}

// //             {!loading && blogs.length === 0 && (
// //               <div className="flex flex-col items-center justify-center px-4 py-12 text-center sm:py-16">
// //                 <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-md" style={{ background: C.mist }}>
// //                   <BookOpen size={28} style={{ color: "#c7d3e3" }} aria-hidden="true" />
// //                 </span>
// //                 <h3 className="font-display text-[19px] font-semibold sm:text-[20px] xl:text-[24px]" style={{ color: C.navy }}>
// //                   No articles found
// //                 </h3>
// //                 <p className="mt-2 max-w-xs text-[14px] text-slate-500 xl:max-w-sm xl:text-[15.5px]">
// //                   {search ? `No results for "${search}". Try a different search term.` : "Check back soon for new articles."}
// //                 </p>
// //                 {(search || activeCategory !== "All") && (
// //                   <button type="button" onClick={clearFilters} className={`${btnBase} mt-6 text-white`} style={{ background: C.navy }}>
// //                     <Sheen />
// //                     <span className="relative">Clear filters</span>
// //                   </button>
// //                 )}
// //               </div>
// //             )}

// //             <AnimatePresence mode="wait">
// //               {!loading && gridBlogs.length > 0 && (
// //                 <motion.div
// //                   key={activeCategory + search + page}
// //                   initial={{ opacity: 0, y: 10 }}
// //                   animate={{ opacity: 1, y: 0 }}
// //                   exit={{ opacity: 0, y: -8 }}
// //                   transition={{ duration: 0.35, ease: EASE }}
// //                   className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${GRID_GAP}`}
// //                 >
// //                   {gridBlogs.map((blog, i) => (
// //                     <BlogCard key={blog._id} blog={blog} index={i} onClick={() => navigate(`/blog/${blog.slug}`)} />
// //                   ))}
// //                 </motion.div>
// //               )}
// //             </AnimatePresence>

// //             {!loading && totalPages > 1 && (
// //               <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
// //                 <button
// //                   type="button"
// //                   onClick={() => setPage((p) => Math.max(1, p - 1))}
// //                   disabled={page === 1}
// //                   aria-label="Previous page"
// //                   className="flex h-10 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-600 transition-colors hover:border-[#0d2a56] disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 xl:h-11 xl:text-[15px]"
// //                 >
// //                   <ChevronLeft size={14} aria-hidden="true" />
// //                   <span className="hidden sm:inline">Prev</span>
// //                 </button>

// //                 {getPageItems(page, totalPages).map((p) =>
// //                   typeof p === "string" ? (
// //                     <span key={p} className="px-1 text-slate-400" aria-hidden="true">…</span>
// //                   ) : (
// //                     <button
// //                       key={p}
// //                       type="button"
// //                       onClick={() => setPage(p)}
// //                       aria-current={p === page ? "page" : undefined}
// //                       aria-label={`Page ${p}`}
// //                       className="h-10 w-10 rounded-md text-[14px] font-bold transition-colors xl:h-11 xl:w-11 xl:text-[15px]"
// //                       style={{
// //                         background: p === page ? C.navy : "#fff",
// //                         color: p === page ? "#fff" : "#64748b",
// //                         border: p === page ? "none" : "1px solid #cbd5e1",
// //                       }}
// //                     >
// //                       {p}
// //                     </button>
// //                   )
// //                 )}

// //                 <button
// //                   type="button"
// //                   onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
// //                   disabled={page === totalPages}
// //                   aria-label="Next page"
// //                   className="flex h-10 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 text-[14px] font-semibold text-slate-600 transition-colors hover:border-[#0d2a56] disabled:cursor-not-allowed disabled:opacity-40 sm:px-4 xl:h-11 xl:text-[15px]"
// //                 >
// //                   <span className="hidden sm:inline">Next</span>
// //                   <ChevronRight size={14} aria-hidden="true" />
// //                 </button>
// //               </nav>
// //             )}
// //           </Container>
// //         </section>

// //         {/* ── NEWSLETTER ── */}
// //         <section className={SECTION_Y} style={{ background: C.mist }} aria-label="Newsletter signup">
// //           <Container>
// //             <Newsletter />
// //           </Container>
// //         </section>

// //         {/* ── TRENDING TOPICS ── */}
// //         <section className={`bg-white ${SECTION_Y}`} aria-labelledby="trending-heading">
// //           <Container>
// //             <SectionHeading eyebrow="Quick reads" title="Trending topics" id="trending-heading" />
// //             <div className="scrollbar-hide -mx-1 mt-5 flex gap-3 overflow-x-auto px-1 pb-2 sm:mt-6 xl:gap-4">
// //               {TRENDING_TOPICS.map((topic, i) => {
// //                 const Icon = topic.icon;
// //                 return (
// //                   <motion.button
// //                     key={topic.name}
// //                     type="button"
// //                     custom={i}
// //                     variants={fadeUpCustom}
// //                     initial="hidden"
// //                     whileInView="visible"
// //                     viewport={VIEW}
// //                     onClick={() => handleTopicClick(topic.name)}
// //                     className="group flex min-w-[148px] flex-shrink-0 flex-col gap-1.5 rounded-md border border-slate-200 px-4 py-4 text-left transition-colors duration-300 hover:border-[#d1a125] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0] sm:min-w-[168px] sm:px-5 sm:py-5 xl:min-w-[190px] xl:px-6"
// //                   >
// //                     <Icon size={19} className="mb-0.5 text-slate-300 transition-colors duration-300 group-hover:text-[#1d4fa0]" aria-hidden="true" />
// //                     <p className="text-[14px] font-semibold sm:text-[14.5px] xl:text-[16px]" style={{ color: C.navy }}>{topic.name}</p>
// //                     <p className="text-[12px] text-slate-400 xl:text-[13px]">{topic.count}</p>
// //                   </motion.button>
// //                 );
// //               })}
// //             </div>
// //           </Container>
// //         </section>

// //         {/* ── RECENT POSTS ── */}
// //         {!loading && recentPosts.length > 0 && isDefaultView && (
// //           <section className={SECTION_Y} style={{ background: C.mist }} aria-labelledby="recent-heading">
// //             <Container>
// //               <SectionHeading eyebrow="Recent" title="Latest from the blog" id="recent-heading" />
// //               <div className="mx-auto mt-5 max-w-4xl sm:mt-6 xl:max-w-5xl">
// //                 {recentPosts.map((blog, i) => (
// //                   <RecentRow key={blog._id} blog={blog} index={i} onClick={() => navigate(`/blog/${blog.slug}`)} />
// //                 ))}
// //               </div>
// //             </Container>
// //           </section>
// //         )}

// //         {/* ── CTA ── */}
// //         {!loading && blogs.length > 0 && (
// //           <section className={`relative overflow-hidden bg-white ${SECTION_Y}`}>
// //             <Container>
// //               <motion.div
// //                 variants={fadeUp}
// //                 initial="hidden"
// //                 whileInView="visible"
// //                 viewport={VIEW}
// //                 className="relative overflow-hidden rounded-lg px-6 py-9 text-center sm:px-10 sm:py-11 lg:py-12 xl:py-14"
// //                 style={{ background: C.navyDark }}
// //               >
// //                 <StarOutline className="pointer-events-none absolute -left-14 -top-14 w-52 opacity-[0.12] sm:-left-20 sm:-top-20 sm:w-72" />
// //                 <div className="relative z-10">
// //                   <p className="text-[12px] font-bold uppercase tracking-widest text-slate-400 sm:text-[13px] xl:text-[14px]">Partner with us</p>
// //                   <h2 className="font-display mx-auto mt-3 max-w-2xl text-[26px] font-semibold leading-tight text-white sm:text-[32px] lg:text-[36px] xl:max-w-3xl xl:text-[42px]">
// //                     Ready to build your team in Kuwait?
// //                   </h2>
// //                   <p className="mx-auto mt-3 max-w-lg text-[14.5px] leading-relaxed text-slate-300 sm:mt-4 sm:text-[15.5px] xl:max-w-xl xl:text-[17px]">
// //                     Talk to our specialists and design the right hiring strategy for your business.
// //                   </p>
// //                   <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:mt-7 sm:flex-row sm:items-center sm:gap-4">
// //                     <button type="button" onClick={() => navigate("/quote")} className={btnBase} style={{ background: C.gold, color: C.navyDark }}>
// //                       <Sheen />
// //                       <span className="relative">Get free quote</span>
// //                     </button>
// //                     <button
// //                       type="button"
// //                       onClick={() => navigate("/contact")}
// //                       className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5`}
// //                     >
// //                       Request manpower
// //                       <ArrowRight size={15} aria-hidden="true" />
// //                     </button>
// //                   </div>
// //                 </div>
// //               </motion.div>
// //             </Container>
// //           </section>
// //         )}

// //         <Footer />
// //         <style>{`
// //           @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
// //           .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
// //           .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
// //           .scrollbar-hide::-webkit-scrollbar { display: none; }
// //           .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
// //         `}</style>
// //       </div>
// //     </MotionConfig>
// //   );
// // }

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { useNavigate, Link } from "react-router-dom";
import axios from "../Axios/Axios";
import {
  Search, BookOpen, ArrowRight, Clock, Send, Globe, Users,
  FileText, Lightbulb, Calendar, ChevronRight, ChevronLeft,
  RefreshCw, TrendingUp, Brain, BarChart2, X, Check, AlertTriangle,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Container from "../components/ui/Container";

const API = "/blog";
const PAGE_SIZE = 9;
const HEADER_H = "var(--header-h, 108px)";

/* Fluid section rhythm: 40px on phones → 80px on large screens */
const SECTION_Y = "py-10 sm:py-14 lg:py-20";

/* ─── Brand palette ─── */
const C = {
  navy: "#0d2a56",
  navyDark: "#081a38",
  royal: "#1d4fa0",
  gold: "#d1a125",
  goldLight: "#eccd76",
  mist: "#f3f6fb",
};

const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "-60px" };
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};
const fadeUpCustom = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: EASE, delay: i * 0.06 },
  }),
};
const stagger = (gap = 0.08, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});
const lineReveal = {
  hidden: { y: "105%" },
  visible: { y: 0, transition: { duration: 0.9, ease: EASE } },
};

const btnBase =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-3.5 text-[15px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const Sheen = () => (
  <span className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
);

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

/* Topics are search shortcuts only — no fabricated article counts. */
const TRENDING_TOPICS = [
  { icon: Globe, name: "Overseas Deployment" },
  { icon: Users, name: "Mass Hiring" },
  { icon: FileText, name: "Visa Processing" },
  { icon: Search, name: "Executive Search" },
  { icon: Lightbulb, name: "HR Strategy" },
  { icon: TrendingUp, name: "Retention" },
  { icon: Brain, name: "AI in Hiring" },
  { icon: BarChart2, name: "Market Trends" },
];

/* ─── Helpers ─── */
const getReadTime = (blog) => {
  if (blog?.readTime) return blog.readTime;
  const text = (blog?.content || blog?.excerpt || "").trim();
  if (!text) return 1;
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
};
const fmtDate = (d) => {
  if (!d) return "";
  const date = new Date(d);
  return Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};
const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/* ─── Skeletons ─── */
const SkeletonCard = () => (
  <div className="animate-pulse overflow-hidden rounded-lg border border-slate-200 bg-white">
    <div className="aspect-[16/10] bg-slate-100" />
    <div className="space-y-3 p-5 sm:p-6">
      <div className="h-3 w-24 rounded-full bg-slate-100" />
      <div className="h-5 rounded bg-slate-100" />
      <div className="h-4 w-5/6 rounded bg-slate-100" />
    </div>
  </div>
);

/* ─── Featured post ─── */
const HeroCard = ({ blog }) => (
  <motion.article
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={VIEW}
    className="group relative min-h-[380px] overflow-hidden rounded-lg focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-white sm:min-h-[460px]"
    style={{ background: C.navyDark }}
  >
    {blog.heroImage && (
      <img
        src={blog.heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-35"
      />
    )}
    <div className="absolute inset-0 bg-gradient-to-t from-[#081a38] via-[#081a38]/60 to-transparent" />
    <StarOutline className="pointer-events-none absolute -right-12 -top-12 w-40 opacity-[0.12] sm:-right-16 sm:-top-16 sm:w-64" />

    <div className="relative flex h-full min-h-[380px] flex-col justify-end p-5 sm:min-h-[460px] sm:p-8 lg:p-12">
      <div className="mb-4 flex flex-wrap items-center gap-3 sm:mb-5">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider"
          style={{ background: C.gold, color: C.navyDark }}
        >
          Featured
        </span>
        {blog.category && (
          <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-white/75">
            {blog.category}
          </span>
        )}
      </div>

      <h2 className="font-display max-w-2xl text-[clamp(1.5rem,1rem+2.2vw,2.625rem)] font-semibold leading-[1.15] text-white">
        {/* Stretched link: whole card is clickable, supports middle-click & keyboard */}
        <Link to={`/blog/${blog.slug}`} className="outline-none after:absolute after:inset-0 after:content-['']">
          {blog.title}
        </Link>
      </h2>
      {blog.excerpt && (
        <p className="mt-3 line-clamp-2 max-w-xl text-[14.5px] leading-relaxed text-slate-300 sm:mt-4 sm:text-[15px]">{blog.excerpt}</p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 sm:mt-8">
        <div className="flex items-center gap-4 text-[13px] font-medium text-slate-400">
          <span className="flex items-center gap-1.5"><Calendar size={13} aria-hidden="true" />{fmtDate(blog.publishedAt)}</span>
          <span className="h-3 w-px bg-white/20" aria-hidden="true" />
          <span className="flex items-center gap-1.5"><Clock size={13} aria-hidden="true" />{getReadTime(blog)} min read</span>
        </div>
        <span className={`${btnBase} w-full bg-white text-[#0d2a56] group-hover:bg-[#eccd76] sm:w-auto`} aria-hidden="true">
          Read article
          <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  </motion.article>
);

/* ─── Blog card ─── */
const BlogCard = ({ blog, index }) => (
  <motion.article
    custom={index}
    variants={fadeUpCustom}
    initial="hidden"
    whileInView="visible"
    viewport={VIEW}
    className="group relative flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors duration-300 hover:border-[#d1a125] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1d4fa0]"
  >
    <div className="relative aspect-[16/10] overflow-hidden bg-slate-50">
      {blog.heroImage ? (
        <img
          src={blog.heroImage}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center" style={{ background: C.mist }}>
          <BookOpen size={32} style={{ color: "#c7d3e3" }} aria-hidden="true" />
        </div>
      )}
      {blog.category && (
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-sm" style={{ color: C.royal }}>
          {blog.category}
        </span>
      )}
    </div>

    <div className="flex flex-1 flex-col p-5 sm:p-6">
      <h3 className="font-display line-clamp-2 text-[17px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0]" style={{ color: C.navy }}>
        <Link to={`/blog/${blog.slug}`} className="outline-none after:absolute after:inset-0 after:content-['']">
          {blog.title}
        </Link>
      </h3>
      {blog.excerpt && <p className="mb-5 mt-2.5 line-clamp-2 flex-1 text-[14px] leading-relaxed text-slate-500">{blog.excerpt}</p>}

      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2.5 text-[12px] font-medium text-slate-400">
          <span className="flex items-center gap-1"><Calendar size={12} aria-hidden="true" />{fmtDate(blog.publishedAt)}</span>
          <span className="h-3 w-px bg-slate-200" aria-hidden="true" />
          <span className="flex items-center gap-1"><Clock size={12} aria-hidden="true" />{getReadTime(blog)} min</span>
        </div>
        <span
          className="flex translate-x-1 items-center gap-1 text-[12px] font-bold opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          style={{ color: C.royal }}
          aria-hidden="true"
        >
          Read <ChevronRight size={13} />
        </span>
      </div>
    </div>
  </motion.article>
);

/* ─── Recent post row ─── */
const RecentRow = ({ blog, index }) => (
  <motion.div
    custom={index}
    variants={fadeUpCustom}
    initial="hidden"
    whileInView="visible"
    viewport={VIEW}
    className="group relative flex items-center gap-3 border-t border-slate-200 py-4 transition-colors duration-300 hover:border-t-[#d1a125] last:border-b focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1d4fa0] sm:gap-5 sm:py-5"
  >
    <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden rounded-md sm:h-24 sm:w-24" style={{ background: C.mist }}>
      {blog.heroImage ? (
        <img src={blog.heroImage} alt="" loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <BookOpen size={22} style={{ color: "#c7d3e3" }} aria-hidden="true" />
      )}
    </div>
    <div className="min-w-0 flex-1">
      {blog.category && <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>{blog.category}</span>}
      <p className="font-display mt-0.5 line-clamp-2 text-[16px] font-semibold leading-snug transition-colors duration-300 group-hover:text-[#1d4fa0]" style={{ color: C.navy }}>
        <Link to={`/blog/${blog.slug}`} className="outline-none after:absolute after:inset-0 after:content-['']">
          {blog.title}
        </Link>
      </p>
      <div className="mt-2 flex items-center gap-3 text-[12px] text-slate-400">
        <span>{fmtDate(blog.publishedAt)}</span>
        <span className="h-2.5 w-px bg-slate-200" aria-hidden="true" />
        <span className="flex items-center gap-1"><Clock size={12} aria-hidden="true" />{getReadTime(blog)} min</span>
      </div>
    </div>
    <ChevronRight size={16} className="flex-shrink-0 text-slate-300" aria-hidden="true" />
  </motion.div>
);

/* ─── Newsletter ─── */
function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const resetTimer = useRef();

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handleSubscribe = async (e) => {
    e?.preventDefault();
    if (loading) return;
    const value = email.trim();
    if (!value) {
      setError("Enter your email address.");
      return;
    }
    if (!isValidEmail(value)) {
      setError("Enter a valid email address.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.post("/enquiry", { type: "newsletter", email: value });
      if (data.success) {
        setSubscribed(true);
        setEmail("");
        resetTimer.current = setTimeout(() => setSubscribed(false), 4000);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.message || "Failed to subscribe. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEW}
      className="relative overflow-hidden rounded-lg p-5 sm:p-8 lg:p-10"
      style={{ background: C.navyDark }}
    >
      <StarOutline className="pointer-events-none absolute -bottom-12 -right-12 w-44 opacity-[0.12] sm:-bottom-20 sm:-right-20 sm:w-72" />
      <div className="relative z-10 grid items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <div>
          <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Stay updated</p>
          <h2 className="font-display mt-3 text-[clamp(1.375rem,1rem+1.6vw,2rem)] font-semibold leading-tight text-white">
            Recruitment insights, delivered weekly
          </h2>
          <p className="mt-3 max-w-[42ch] text-[14.5px] leading-relaxed text-slate-300">
            Join HR leaders who read our digest every Thursday.
          </p>
        </div>

        <div>
          <AnimatePresence mode="wait">
            {subscribed ? (
              <motion.div
                key="ok"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className="flex items-center gap-3 rounded-md border border-white/15 bg-white/5 px-5 py-4"
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full" style={{ background: C.gold }}>
                  <Check size={16} strokeWidth={3} color={C.navyDark} aria-hidden="true" />
                </span>
                <p className="text-[14.5px] font-semibold text-white">You're subscribed. Check your inbox.</p>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubscribe} initial={{ opacity: 0 }} animate={{ opacity: 1 }} noValidate>
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">Email address</label>
                  <input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
                    placeholder="you@company.com"
                    aria-invalid={!!error}
                    aria-describedby={error ? "newsletter-error" : undefined}
                    className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-5 py-3.5 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#d1a125]"
                  />
                  <button type="submit" disabled={loading} className={`${btnBase} flex-shrink-0`} style={{ background: C.gold, color: C.navyDark }}>
                    <Sheen />
                    <Send size={14} className="relative" aria-hidden="true" />
                    <span className="relative">{loading ? "Subscribing…" : "Subscribe"}</span>
                  </button>
                </div>
                {error && <p id="newsletter-error" role="alert" className="mt-2 text-[13px] text-red-300">{error}</p>}
              </motion.form>
            )}
          </AnimatePresence>
          <p className="mt-3 text-[12.5px] text-slate-400">No spam. Unsubscribe anytime.</p>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════
   PAGE
═══════════════════════════════ */
export default function BlogPage() {
  const navigate = useNavigate();

  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");            // what the user typed
  const [debouncedSearch, setDebouncedSearch] = useState(""); // what we query with
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [categories, setCategories] = useState(["All"]);
  const requestId = useRef(0);

  /* The Navbar leaves a white spacer above the hero (it ignores spacer={false}).
     Measure how tall everything above the hero is, pull the hero up by that
     amount so it starts at the top of the page under the fixed navbar, and add
     the same amount back as padding so the content stays clear of the navbar. */
  const heroRef = useRef(null);
  const pullRef = useRef(0);
  const [heroPull, setHeroPull] = useState(0);
  useLayoutEffect(() => {
    const measure = () => {
      const el = heroRef.current;
      if (!el) return;
      const natural = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + pullRef.current));
      if (natural !== pullRef.current) {
        pullRef.current = natural;
        setHeroPull(natural);
      }
    };
    measure();
    const t = setTimeout(measure, 400); // after navbar/fonts settle
    window.addEventListener("resize", measure);
    return () => { clearTimeout(t); window.removeEventListener("resize", measure); };
  }, []);
  const gridTop = useRef(null);
  const firstRender = useRef(true);

  /* Debounce typing. Page reset and query update land in one batched render,
     so changing the search never triggers two fetches. */
  useEffect(() => {
    const q = search.trim();
    if (q === debouncedSearch) return;
    const t = setTimeout(() => {
      setDebouncedSearch(q);
      setPage(1);
    }, 350);
    return () => clearTimeout(t);
  }, [search, debouncedSearch]);

  /* Single source of truth for fetching. Stale responses are ignored. */
  useEffect(() => {
    const id = ++requestId.current;
    const controller = new AbortController();

    (async () => {
      setLoading(true);
      setError(false);
      try {
        const params = { page, limit: PAGE_SIZE };
        if (debouncedSearch) params.search = debouncedSearch;
        if (activeCategory !== "All") params.category = activeCategory;

        const { data } = await axios.get(API, { params, signal: controller.signal });
        if (id !== requestId.current) return;

        const list = Array.isArray(data?.blogs) ? data.blogs : [];
        setBlogs(list);
        setTotalPages(Math.max(1, data?.totalPages || 1));
        setTotalCount(data?.total ?? list.length);

        // Seed category chips once from the first unfiltered response.
        // Swap for a dedicated categories endpoint if the API adds one.
        if (activeCategory === "All" && !debouncedSearch) {
          setCategories((prev) =>
            prev.length > 1
              ? prev
              : ["All", ...new Set(list.map((b) => b.category).filter(Boolean))]
          );
        }
      } catch (err) {
        if (id !== requestId.current || err?.code === "ERR_CANCELED" || err?.name === "CanceledError") return;
        console.error(err);
        setBlogs([]);
        setError(true);
      } finally {
        if (id === requestId.current) setLoading(false);
      }
    })();

    return () => controller.abort();
  }, [page, activeCategory, debouncedSearch]);

  /* Scroll back to the list when paging (not on first load). */
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    gridTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [page]);

  const handleTopicClick = (topicName) => {
    setActiveCategory("All");
    setSearch(topicName);
    setDebouncedSearch(topicName);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setDebouncedSearch("");
    setActiveCategory("All");
    setPage(1);
  };

  const isFiltered = !!debouncedSearch || activeCategory !== "All";
  const isDefaultView = !isFiltered && page === 1;
  const featured = blogs[0];
  const showFeatured = isDefaultView && !!featured;
  const gridBlogs = isDefaultView ? blogs.slice(1) : blogs;
  const recentPosts = blogs.slice(0, 4);

  /* Windowed pagination: 1 … 4 5 6 … 20 */
  const pageItems = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pageItems.push(p);
    else if (pageItems[pageItems.length - 1] !== "…") pageItems.push("…");
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-white font-body antialiased selection:bg-[#d1a125]/30">
        {/* spacer={false}: the hero below adds its own top padding, so no white gap */}
        <Navbar spacer={false} />

        {/* ── HERO ── */}
        <section
          ref={heroRef}
          className="relative overflow-hidden"
          style={{
            background: C.navyDark,
            marginTop: -heroPull,
            paddingTop: `calc(${heroPull}px + clamp(1.5rem, 4vw, 3rem))`,
            paddingBottom: "clamp(2.5rem, 5vw, 4rem)",
          }}
        >
          <StarOutline className="pointer-events-none absolute -right-[20%] top-1/2 w-[min(680px,95vw)] -translate-y-1/2 opacity-[0.12]" />
          <Container className="relative z-10">
            <motion.div variants={stagger(0.12, 0.1)} initial="hidden" animate="visible">
              <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-[13.5px] text-slate-400 sm:mb-6">
                <Link to="/" className="transition-colors hover:text-white">Home</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span className="text-white" aria-current="page">Insights</span>
              </motion.nav>

              <h1 className="font-display max-w-[18ch] text-white font-semibold tracking-[-0.02em] leading-[1.05] text-[clamp(2.125rem,1.2rem+4vw,3.875rem)]">
                {["Expert insights on", "global recruitment"].map((t) => (
                  <span key={t} className="block overflow-hidden pb-[0.1em]">
                    <motion.span className="block" variants={lineReveal}>{t}</motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                variants={fadeUp}
                className="mt-4 max-w-[54ch] text-[clamp(15px,1vw+12px,17px)] leading-[1.7] text-slate-300 sm:mt-5"
              >
                Industry trends, hiring strategies and workforce intelligence from Kuwait's
                manpower recruitment specialists.
              </motion.p>

              <motion.div variants={fadeUp} className="relative mt-6 w-full max-w-lg" role="search">
                <Search size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                <label htmlFor="blog-search" className="sr-only">Search articles</label>
                <input
                  id="blog-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search articles…"
                  className="w-full rounded-md border border-white/15 bg-white/5 py-3.5 pl-11 pr-11 text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-slate-400 focus:border-[#d1a125] [&::-webkit-search-cancel-button]:hidden"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => { setSearch(""); setDebouncedSearch(""); setPage(1); }}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                )}
              </motion.div>

              <motion.ul variants={stagger(0.08)} className="mt-6 flex flex-wrap gap-2.5">
                {[
                  ...(totalCount > 0 ? [{ icon: BookOpen, label: `${totalCount} article${totalCount !== 1 ? "s" : ""}` }] : []),
                  { icon: RefreshCw, label: "Updated weekly" },
                ].map(({ icon: Icon, label }) => (
                  <motion.li
                    key={label}
                    variants={fadeUp}
                    className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[13px] font-semibold text-slate-300"
                  >
                    <Icon size={13} style={{ color: C.gold }} aria-hidden="true" />
                    {label}
                  </motion.li>
                ))}
              </motion.ul>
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

        {/* ── STICKY CATEGORY FILTER (sits just below the fixed navbar) ── */}
        {categories.length > 1 && (
          <nav
            aria-label="Filter articles by category"
            className="sticky z-20 border-b border-slate-200 bg-white/90 backdrop-blur-md"
            style={{ top: HEADER_H }}
          >
            <Container>
              <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto py-3">
                {categories.map((cat) => {
                  const on = cat === activeCategory;
                  return (
                    <button
                      key={cat}
                      onClick={() => { setActiveCategory(cat); setPage(1); }}
                      aria-pressed={on}
                      className="shrink-0 rounded-full px-4 py-2 text-[13px] font-bold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0]"
                      style={{ background: on ? C.navy : "#f1f5f9", color: on ? "#fff" : "#64748b" }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </Container>
          </nav>
        )}

        {/* ── FEATURED ── */}
        {showFeatured && !loading && (
          <section className="bg-white pb-4 pt-8 sm:pt-10 lg:pt-12" aria-labelledby="featured-heading">
            <Container>
              <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Featured</p>
              <h2 id="featured-heading" className="font-display mt-2 text-[clamp(1.375rem,1rem+1.2vw,1.625rem)] font-semibold" style={{ color: C.navy }}>Editor's pick</h2>
              <div className="mt-5 sm:mt-6">
                <HeroCard blog={featured} />
              </div>
            </Container>
          </section>
        )}

        {/* ── ARTICLE GRID ── */}
        <section
          ref={gridTop}
          className="bg-white pb-10 pt-8 sm:pb-14 lg:pb-20"
          aria-label="Articles"
          style={{ scrollMarginTop: `calc(${HEADER_H} + 64px)` }}
        >
          <Container>
            {!loading && !error && gridBlogs.length > 0 && (
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[13px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>
                    {debouncedSearch ? "Results" : activeCategory !== "All" ? activeCategory : "All articles"}
                  </p>
                  <h2 className="font-display mt-1.5 text-[clamp(1.25rem,1rem+1vw,1.5rem)] font-semibold" style={{ color: C.navy }}>
                    {debouncedSearch ? `Results for "${debouncedSearch}"` : isDefaultView ? "Latest articles" : activeCategory === "All" ? "All articles" : activeCategory}
                  </h2>
                </div>
                <span className="flex-shrink-0 text-[13px] font-medium text-slate-400" aria-live="polite">
                  {totalCount} article{totalCount !== 1 ? "s" : ""}
                </span>
              </div>
            )}

            {loading && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3" aria-busy="true" aria-label="Loading articles">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            )}

            {!loading && error && (
              <div role="alert" className="flex flex-col items-center justify-center py-16 text-center sm:py-20">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-md" style={{ background: C.mist }}>
                  <AlertTriangle size={28} style={{ color: C.gold }} aria-hidden="true" />
                </span>
                <h3 className="font-display text-[20px] font-semibold" style={{ color: C.navy }}>Couldn't load articles</h3>
                <p className="mt-2 max-w-xs text-[14px] text-slate-500">
                  Something went wrong while fetching the blog. Check your connection and try again.
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className={`${btnBase} mt-6 text-white`}
                  style={{ background: C.navy }}
                >
                  <Sheen />
                  <span className="relative">Reload</span>
                </button>
              </div>
            )}

            {!loading && !error && blogs.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 text-center sm:py-20">
                <span className="mb-5 flex h-16 w-16 items-center justify-center rounded-md" style={{ background: C.mist }}>
                  <BookOpen size={28} style={{ color: "#c7d3e3" }} aria-hidden="true" />
                </span>
                <h3 className="font-display text-[20px] font-semibold" style={{ color: C.navy }}>No articles found</h3>
                <p className="mt-2 max-w-xs text-[14px] text-slate-500">
                  {debouncedSearch ? `No results for "${debouncedSearch}". Try a different search term.` : "Check back soon for new articles."}
                </p>
                {isFiltered && (
                  <button onClick={clearFilters} className={`${btnBase} mt-6 text-white`} style={{ background: C.navy }}>
                    <Sheen />
                    <span className="relative">Clear filters</span>
                  </button>
                )}
              </div>
            )}

            <AnimatePresence mode="wait">
              {!loading && !error && gridBlogs.length > 0 && (
                <motion.div
                  key={`${activeCategory}|${debouncedSearch}|${page}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
                >
                  {gridBlogs.map((blog, i) => (
                    <BlogCard key={blog._id || blog.slug} blog={blog} index={i} />
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {!loading && !error && totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  aria-label="Previous page"
                  className="flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-[14px] font-semibold text-slate-600 transition-colors hover:border-[#0d2a56] disabled:cursor-not-allowed disabled:opacity-40 sm:px-4"
                >
                  <ChevronLeft size={14} aria-hidden="true" /> Prev
                </button>
                {pageItems.map((p, i) =>
                  p === "…" ? (
                    <span key={`e${i}`} className="px-1 text-slate-400" aria-hidden="true">…</span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      aria-current={p === page ? "page" : undefined}
                      aria-label={`Page ${p}`}
                      className="h-9 w-9 rounded-md text-[14px] font-bold transition-colors sm:h-10 sm:w-10"
                      style={{ background: p === page ? C.navy : "#fff", color: p === page ? "#fff" : "#64748b", border: p === page ? "none" : "1px solid #cbd5e1" }}
                    >
                      {p}
                    </button>
                  )
                )}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  aria-label="Next page"
                  className="flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2.5 text-[14px] font-semibold text-slate-600 transition-colors hover:border-[#0d2a56] disabled:cursor-not-allowed disabled:opacity-40 sm:px-4"
                >
                  Next <ChevronRight size={14} aria-hidden="true" />
                </button>
              </nav>
            )}
          </Container>
        </section>

        {/* ── NEWSLETTER ── */}
        <section className={SECTION_Y} style={{ background: C.mist }} aria-label="Newsletter signup">
          <Container>
            <Newsletter />
          </Container>
        </section>

        {/* ── TRENDING TOPICS ── */}
        <section className={`bg-white ${SECTION_Y}`} aria-labelledby="trending-heading">
          <Container>
            <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Quick reads</p>
            <h2 id="trending-heading" className="font-display mt-2 text-[clamp(1.375rem,1rem+1.2vw,1.625rem)] font-semibold" style={{ color: C.navy }}>Trending topics</h2>
            <div className="scrollbar-hide mt-5 flex gap-3 overflow-x-auto pb-2 sm:mt-6">
              {TRENDING_TOPICS.map((topic, i) => {
                const Icon = topic.icon;
                return (
                  <motion.button
                    type="button"
                    key={topic.name}
                    custom={i}
                    variants={fadeUpCustom}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEW}
                    onClick={() => {
                      handleTopicClick(topic.name);
                      gridTop.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    className="group flex min-w-[140px] flex-shrink-0 flex-col gap-1.5 rounded-md border border-slate-200 px-4 py-4 text-left transition-colors duration-300 hover:border-[#d1a125] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4fa0] sm:min-w-[168px] sm:px-5 sm:py-5"
                  >
                    <Icon size={19} className="mb-0.5 text-slate-300 transition-colors duration-300 group-hover:text-[#1d4fa0]" aria-hidden="true" />
                    <span className="text-[14.5px] font-semibold" style={{ color: C.navy }}>{topic.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </Container>
        </section>

        {/* ── RECENT POSTS ── */}
        {!loading && !error && recentPosts.length > 0 && isDefaultView && (
          <section className={SECTION_Y} style={{ background: C.mist }} aria-labelledby="recent-heading">
            <Container>
              <p className="text-[14px] font-bold uppercase tracking-wider" style={{ color: C.gold }}>Recent</p>
              <h2 id="recent-heading" className="font-display mt-2 text-[clamp(1.375rem,1rem+1.2vw,1.625rem)] font-semibold" style={{ color: C.navy }}>Latest from the blog</h2>
              <div className="mx-auto mt-5 max-w-4xl sm:mt-6">
                {recentPosts.map((blog, i) => (
                  <RecentRow key={blog._id || blog.slug} blog={blog} index={i} />
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* ── CTA ── */}
        {!loading && !error && blogs.length > 0 && (
          <section className={`relative overflow-hidden bg-white ${SECTION_Y}`}>
            <Container>
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={VIEW}
                className="relative overflow-hidden rounded-lg px-5 py-9 text-center sm:p-10 lg:p-12"
                style={{ background: C.navyDark }}
              >
                <StarOutline className="pointer-events-none absolute -left-14 -top-14 w-48 opacity-[0.12] sm:-left-20 sm:-top-20 sm:w-72" />
                <div className="relative z-10">
                  <p className="text-[13px] font-bold uppercase tracking-widest text-slate-400">Partner with us</p>
                  <h2 className="font-display mx-auto mt-4 max-w-2xl text-[clamp(1.5rem,1rem+2vw,2.375rem)] font-semibold leading-tight text-white">
                    Ready to build your team in Kuwait?
                  </h2>
                  <p className="mx-auto mt-4 max-w-lg text-[15.5px] leading-relaxed text-slate-300">
                    Talk to our specialists and design the right hiring strategy for your business.
                  </p>
                  <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:gap-4">
                    <button onClick={() => navigate("/quote")} className={btnBase} style={{ background: C.gold, color: C.navyDark }}>
                      <Sheen />
                      <span className="relative">Get free quote</span>
                    </button>
                    <button onClick={() => navigate("/contact")} className={`${btnBase} border border-white/25 text-white hover:border-white/60 hover:bg-white/5`}>
                      Request manpower
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </Container>
          </section>
        )}

        {/* <Footer /> */}
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600;700&display=swap');
          .font-display { font-family: 'Fraunces', Georgia, serif; font-optical-sizing: auto; }
          .font-body { font-family: 'DM Sans', system-ui, sans-serif; }
          .scrollbar-hide::-webkit-scrollbar { display: none; }
          .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
          /* Sticky filter bar offset: shorter navbar on phones */
          :root { --header-h: 72px; }
          @media (min-width: 1024px) { :root { --header-h: 108px; } }
        `}</style>
      </div>
    </MotionConfig>
  );
}