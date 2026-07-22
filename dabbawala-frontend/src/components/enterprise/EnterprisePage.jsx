// import { motion } from "framer-motion";
// // import { FiAlertTriangle, FiArrowRight, FiCheckCircle, FiDatabase, FiFilter, FiRefreshCw, FiSearch } from "react-icons/fi";
// // import { statusPanels } from "../../config/enterpriseConfig";
// import { FiArrowRight, FiFilter, FiSearch } from "react-icons/fi";

// function MiniChart({ tone = "orange" }) {
//   const bars = [42, 68, 54, 82, 64, 92, 76];
//   return (
//     <div className="flex h-36 items-end gap-3 rounded-3xl bg-stone-50 p-5" aria-label="Performance chart preview">
//       {bars.map((height, index) => (
//         <div key={index} className="flex flex-1 items-end rounded-full bg-white">
//           <div className={`w-full rounded-full ${tone === "green" ? "bg-green-600" : "bg-orange-600"}`} style={{ height: `${height}%` }} />
//         </div>
//       ))}
//     </div>
//   );
// }

// function EnterprisePage({ page, variant = "dashboard" }) {
//   const isPublic = variant === "public" || page.role === "Public" || page.role === "Auth";
//   const tone = page.role === "Vendor" ? "green" : "orange";

//   return (
//     <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22 }} className={isPublic ? "bg-white" : ""}>
//       <section className={isPublic ? "mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" : ""}>
//         <div className={`grid gap-8 ${isPublic ? "lg:grid-cols-[0.95fr_1.05fr] lg:items-center" : ""}`}>
//           <div>
//             <div className="flex flex-wrap items-center gap-3">
//               <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${tone === "green" ? "bg-green-100 text-green-800" : "bg-orange-100 text-orange-800"}`}>{page.role}</span>
//               <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-600">{page.tone}</span>
//             </div>
//             <h1 className={`${isPublic ? "text-4xl sm:text-5xl" : "text-3xl"} mt-4 font-extrabold tracking-tight text-stone-950`}>{page.title}</h1>
//             <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-600">{page.description}</p>
//             <div className="mt-6 flex flex-col gap-3 sm:flex-row">
//               <button className={`${tone === "green" ? "bg-green-700 hover:bg-green-800" : "bg-orange-600 hover:bg-orange-700"} inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-white transition`}>
//                 Primary action <FiArrowRight />
//               </button>
//               <button className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 font-bold text-stone-800 transition hover:border-orange-300 hover:text-orange-700">
//                 <FiFilter /> Advanced filters
//               </button>
//             </div>
//           </div>

//           {isPublic && (
//             <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-stone-100 shadow-xl shadow-stone-950/10">
//               <img src={page.image} alt={`${page.title} food and marketplace visual`} className="h-80 w-full object-cover" loading="lazy" />
//             </div>
//           )}
//         </div>

//         <div className="mt-8 grid gap-5 md:grid-cols-3">
//           {page.stats.map((stat) => (
//             <article key={stat.label} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm">
//               <p className="text-sm font-bold text-stone-500">{stat.label}</p>
//               <strong className="mt-2 block text-3xl font-extrabold text-stone-950">{stat.value}</strong>
//               <span className="mt-2 inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-extrabold text-green-800">{stat.trend}</span>
//             </article>
//           ))}
//         </div>

//         <div className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
//           <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//               <div>
//                 <h2 className="text-xl font-extrabold text-stone-950">Workspace</h2>
//                 <p className="mt-1 text-sm text-stone-500">Search, filters, status, and enterprise table pattern.</p>
//               </div>
//               <div className="flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-500"><FiSearch /> Search</div>
//             </div>
//             <div className="mt-5 overflow-hidden rounded-2xl border border-stone-200">
//               {page.rows.map((row, index) => (
//                 <div key={`${row[0]}-${index}`} className="grid gap-3 border-b border-stone-200 p-4 text-sm last:border-b-0 md:grid-cols-4">
//                   {row.map((cell) => <span key={cell} className="font-semibold text-stone-700">{cell}</span>)}
//                 </div>
//               ))}
//             </div>
//           </section>

//           <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//             <h2 className="text-xl font-extrabold text-stone-950">Performance</h2>
//             <p className="mt-1 text-sm text-stone-500">Chart-ready analytics surface.</p>
//             <div className="mt-5"><MiniChart tone={tone} /></div>
//             <div className="mt-5 grid gap-3">
//               {page.quickActions.map((action) => {
//                 const Icon = action.icon;
//                 return <button key={action.label} className="flex items-center justify-between rounded-2xl bg-stone-50 px-4 py-3 text-left font-bold text-stone-700 hover:bg-orange-50 hover:text-orange-800"><span className="flex items-center gap-3"><Icon /> {action.label}</span><FiArrowRight /></button>;
//               })}
//             </div>
//           </section>
//         </div>

//         {/* <div className="mt-8 grid gap-5 lg:grid-cols-3">
//           <StateCard type="loading" title="Loading state" text={statusPanels.loading} />
//           <StateCard type="empty" title="Empty state" text={statusPanels.empty} />
//           <StateCard type="error" title="Error state" text={statusPanels.error} />
//         </div> */}

//         {/* <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
//           <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//             <h2 className="text-xl font-extrabold text-stone-950">API contract</h2>
//             <div className="mt-4 rounded-2xl bg-stone-950 p-4 font-mono text-sm text-green-300">{page.endpoint}</div>
//             <p className="mt-4 text-sm leading-6 text-stone-600">This screen is prepared for Axios service integration, JWT auth headers, role guards, pagination, sorting, and normalized error handling.</p>
//           </section>
//           <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
//             <h2 className="text-xl font-extrabold text-stone-950">Recent activity</h2>
//             <div className="mt-5 grid gap-4">
//               {page.insights.map((item) => (
//                 <div key={item} className="flex gap-3 rounded-2xl bg-stone-50 p-4">
//                   <FiCheckCircle className="mt-1 shrink-0 text-green-600" />
//                   <p className="text-sm leading-6 text-stone-700">{item}</p>
//                 </div>
//               ))}
//             </div>
//           </section>
//         </div> */}
//       </section>
//     </motion.div>
//   );
// }

// export default EnterprisePage;
