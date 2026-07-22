// import { Link } from "react-router-dom";
// import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";

// const columns = [
//   { title: "Product", links: ["Services", "Pricing", "FAQ"] },
//   { title: "Portals", links: ["Customer", "Vendor", "Admin"] },
//   { title: "Company", links: ["About", "Contact", "Careers"] },
// ];

// function Footer() {
//   return (
//     <footer className="bg-stone-950 text-white">
//       <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
//         <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
//           <div>
//             <div className="flex items-center gap-3">
//               <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-600 text-lg font-black">SD</span>
//               <div>
//                 <h2 className="text-xl font-extrabold">Smart Dabbawala</h2>
//                 <p className="text-sm text-stone-400">Premium homemade meal marketplace</p>
//               </div>
//             </div>
//             <p className="mt-5 max-w-sm text-sm leading-6 text-stone-300">
//               Helping customers eat better and helping local dabbawalas run reliable, digital-first food businesses.
//             </p>
//             <div className="mt-6 grid gap-3 text-sm text-stone-300">
//               <span className="flex items-center gap-3"><FiMapPin className="text-orange-400" /> Pune, Maharashtra</span>
//               <span className="flex items-center gap-3"><FiPhone className="text-orange-400" /> +91 98765 43210</span>
//               <span className="flex items-center gap-3"><FiMail className="text-orange-400" /> hello@smartdabbawala.in</span>
//             </div>
//           </div>

//           {columns.map((column) => (
//             <div key={column.title}>
//               <h3 className="font-bold text-white">{column.title}</h3>
//               <div className="mt-4 grid gap-3 text-sm text-stone-400">
//                 {column.links.map((link) => (
//                   <Link key={link} to={link === "Services" ? "/services" : link === "Pricing" ? "/pricing" : link === "FAQ" ? "/faq" : link === "About" ? "/about" : link === "Contact" ? "/contact" : "/"} className="transition hover:text-orange-300">
//                     {link}
//                   </Link>
//                 ))}
//               </div>
//             </div>
//           ))}
//         </div>
//         <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
//           <span>© 2026 Smart Dabbawala Marketplace. All rights reserved.</span>
//           <span>React frontend ready for Spring Boot API integration.</span>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;

import { Link } from "react-router-dom";

import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiGithub,
  FiSend,
} from "react-icons/fi";

const footerSections = [
  {
    title: "Marketplace",
    links: [
      { name: "Services", path: "/services" },
      { name: "Pricing", path: "/pricing" },
      { name: "Meal Plans", path: "/meal-plans" },
      { name: "FAQ", path: "/faq" },
    ],
  },
  {
    title: "Customers",
    links: [
      { name: "Browse Meals", path: "/meals" },
      { name: "Subscriptions", path: "/subscriptions" },
      { name: "Track Orders", path: "/tracking" },
      { name: "Customer Portal", path: "/login" },
    ],
  },
  {
    title: "Vendors",
    links: [
      { name: "Become a Vendor", path: "/register" },
      { name: "Vendor Dashboard", path: "/login" },
      { name: "Business Growth", path: "/vendor" },
      { name: "Support", path: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About Us", path: "/about" },
      { name: "Contact", path: "/contact" },
      { name: "Careers", path: "/careers" },
      { name: "Privacy Policy", path: "/privacy" },
    ],
  },
];
export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white">

      <div className="mx-auto max-w-7xl px-4 py-20">

        <div className="grid gap-16 lg:grid-cols-[1.5fr_3fr]">

          {/* Company */}

          <div>

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-600 text-2xl">

                🍱

              </div>

              <div>

                <h2 className="text-2xl font-black">

                  BhojanBandhu

                </h2>

                <p className="text-sm text-stone-400">

                  Smart Meal Marketplace

                </p>

              </div>

            </div>

            <p className="mt-6 max-w-md leading-8 text-stone-400">

              Connecting customers with trusted local
              tiffin providers through one intelligent
              digital marketplace. Fresh meals,
              transparent pricing, subscriptions and
              real-time delivery tracking.

            </p>
            {/* Contact */}

            <div className="mt-8 space-y-4">

              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-stone-400 transition hover:text-orange-400"
              >
                <FiMapPin />

                Nagpur, Maharashtra, India

              </a>

              <a
                href="tel:+919876543210"
                className="flex items-center gap-3 text-stone-400 transition hover:text-orange-400"
              >
                <FiPhone />

                +91 98765 43210

              </a>

              <a
                href="mailto:support@bhojanbandhu.in"
                className="flex items-center gap-3 text-stone-400 transition hover:text-orange-400"
              >
                <FiMail />

                support@bhojanbandhu.in

              </a>

            </div>

            {/* Social Icons */}

            <div className="mt-8 flex gap-4">

              {[
                FiFacebook,
                FiInstagram,
                FiLinkedin,
                FiTwitter,
                FiGithub,
              ].map((Icon, index) => (

                <a
                  key={index}
                  href="/"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-800 transition hover:bg-orange-600"
                >

                  <Icon size={18} />

                </a>

              ))}

            </div>

          </div>

          {/* Links */}

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

            {footerSections.map((section) => (

              <div key={section.title}>

                <h3 className="text-lg font-bold">

                  {section.title}

                </h3>

                <div className="mt-5 grid gap-3">

                  {section.links.map((link) => (

                    <Link
                      key={link.name}
                      to={link.path}
                      className="text-sm text-stone-400 transition hover:text-orange-400"
                    >

                      {link.name}

                    </Link>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* Newsletter */}

        <div className="mt-16 rounded-3xl border border-white/10 bg-stone-900 p-8">

          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

            <div>

              <h3 className="text-2xl font-bold">

                Subscribe to our Newsletter

              </h3>

              <p className="mt-2 text-stone-400">

                Get updates about new vendors,
                meal plans, offers and platform features.

              </p>

            </div>

            <form className="flex w-full max-w-xl">

              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 rounded-l-2xl border border-stone-700 bg-stone-800 px-5 py-4 text-white outline-none"
              />

              <button
                className="flex items-center gap-2 rounded-r-2xl bg-orange-600 px-6 font-bold transition hover:bg-orange-700"
              >

                <FiSend />

                Subscribe

              </button>

            </form>

          </div>

        </div>
                {/* Bottom Footer */}

        <div className="mt-12 border-t border-white/10 pt-8">

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

            {/* Copyright */}

            <div>

              <p className="text-sm text-stone-400">

                © {new Date().getFullYear()} BhojanBandhu Marketplace.
                All rights reserved.

              </p>

              <p className="mt-2 text-xs text-stone-500">

                Empowering customers and local food entrepreneurs
                through a smart digital marketplace.

              </p>

            </div>

            {/* Footer Links */}

            <div className="flex flex-wrap gap-6 text-sm">

              <Link
                to="/privacy"
                className="text-stone-400 transition hover:text-orange-400"
              >
                Privacy Policy
              </Link>

              <Link
                to="/terms"
                className="text-stone-400 transition hover:text-orange-400"
              >
                Terms & Conditions
              </Link>

              <Link
                to="/cookies"
                className="text-stone-400 transition hover:text-orange-400"
              >
                Cookie Policy
              </Link>

              <Link
                to="/sitemap"
                className="text-stone-400 transition hover:text-orange-400"
              >
                Sitemap
              </Link>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}