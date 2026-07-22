import {
  FiActivity,
  FiArchive,
  FiBell,
  FiBookOpen,
  FiBriefcase,
  FiCheckCircle,
  FiCreditCard,
  FiDollarSign,
  FiFileText,
  FiGift,
  FiGlobe,
  FiHeart,
  FiHelpCircle,
  FiHome,
  FiLayers,
  FiLock,
  FiMap,
  FiMapPin,
  FiMessageCircle,
  FiPackage,
  FiPieChart,
  FiSettings,
  FiShield,
  FiShoppingBag,
  FiStar,
  FiTruck,
  FiUser,
  FiUsers,
  FiZap,
} from "react-icons/fi";

export const foodImages = {
  thali: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=80",
  tiffin: "https://images.unsplash.com/photo-1604909052743-94e838986d24?auto=format&fit=crop&w=1200&q=80",
  mealPrep: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
  delivery: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=1200&q=80",
  vendor: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=1200&q=80",
  support: "https://images.unsplash.com/photo-1556745757-8d76bdb6984b?auto=format&fit=crop&w=1200&q=80",
};

const publicBase = {
  role: "Public",
  tone: "Marketplace",
  stats: [
    { label: "Verified kitchens", value: "320+", trend: "+18 this month" },
    { label: "Meals delivered", value: "42k+", trend: "96% on-time" },
    { label: "Cities ready", value: "12", trend: "Pune pilot" },
  ],
  rows: [
    ["Homemade Thali", "Lunch plan", "₹129", "Available"],
    ["Protein Tiffin", "Fitness meal", "₹179", "Available"],
    ["Family Dinner", "Subscription", "₹349", "Few slots"],
  ],
};

const customerBase = {
  role: "Customer",
  tone: "Self-service",
  stats: [
    { label: "Active orders", value: "3", trend: "1 out for delivery" },
    { label: "Monthly savings", value: "₹1,840", trend: "+12%" },
    { label: "Wallet balance", value: "₹1,240", trend: "Auto-pay active" },
  ],
  rows: [
    ["ORD-1048", "Balanced Thali", "Out for delivery", "12:45 PM"],
    ["SUB-2201", "Monthly Lunch", "Active", "Renews Aug 1"],
    ["TKT-318", "Delivery support", "Open", "2 replies"],
  ],
};

const vendorBase = {
  role: "Vendor",
  tone: "Operations",
  stats: [
    { label: "Today orders", value: "86", trend: "18 pending" },
    { label: "Subscribers", value: "312", trend: "+24 this week" },
    { label: "Payout due", value: "₹54,800", trend: "Friday" },
  ],
  rows: [
    ["#8912", "Veg thali", "Preparing", "12:30 PM"],
    ["#8913", "Protein tiffin", "Packed", "1:00 PM"],
    ["#8914", "Jain lunch", "Accepted", "12:45 PM"],
  ],
};

const adminBase = {
  role: "Admin",
  tone: "Control center",
  stats: [
    { label: "Daily orders", value: "1,284", trend: "+7%" },
    { label: "GMV", value: "₹18.6L", trend: "+15%" },
    { label: "Open risks", value: "14", trend: "5 high priority" },
  ],
  rows: [
    ["Vendor approval", "Meera Kitchen", "Pending", "KYC review"],
    ["Support ticket", "Delayed order", "Escalated", "SLA 32m"],
    ["System health", "Payments API", "Healthy", "99.98%"],
  ],
};

const icons = [FiShoppingBag, FiTruck, FiCreditCard, FiBell, FiShield, FiPieChart];

const makePage = (base, key, title, description, endpoint, image = foodImages.thali) => ({
  key,
  title,
  description,
  endpoint,
  image,
  ...base,
  actions: ["Create", "Export", "Filter"],
  insights: [
    "API-ready screen state with loading, empty, error, and success treatments.",
    "Designed with accessible cards, tables, keyboard-friendly controls, and mobile stacking.",
    "Prepared for Spring Boot JWT protected endpoints through the service layer.",
  ],
  quickActions: [
    { label: "Review queue", icon: icons[0] },
    { label: "Track status", icon: icons[1] },
    { label: "Open report", icon: icons[5] },
  ],
});

export const publicPages = [
  makePage(publicBase, "meal-plans", "Meal Plans", "Compare tiffin, thali, family dinner, and fitness meal plans with real customer-facing plan cards.", "/api/public/meal-plans", foodImages.thali),
  makePage(publicBase, "subscriptions", "Subscriptions", "Explain pause, resume, delivery windows, billing, and preference rules for recurring meal plans.", "/api/public/subscriptions", foodImages.tiffin),
  makePage(publicBase, "testimonials", "Testimonials", "Show trust signals from customers, vendors, students, families, and working professionals.", "/api/public/testimonials", foodImages.mealPrep),
  makePage(publicBase, "careers", "Careers", "Hiring page for operations, engineering, support, city growth, and vendor onboarding roles.", "/api/public/careers", foodImages.vendor),
  makePage(publicBase, "blog", "Blog", "Food, nutrition, subscription, vendor growth, and marketplace education content.", "/api/public/blog", foodImages.thali),
  makePage(publicBase, "blog/smart-tiffin-subscriptions", "Blog Details", "Long-form article layout with author, reading time, related posts, and newsletter CTA.", "/api/public/blog/{slug}", foodImages.tiffin),
  makePage(publicBase, "privacy-policy", "Privacy Policy", "Enterprise privacy policy page covering account data, orders, payments, location, and communications.", "/api/public/legal/privacy", foodImages.support),
  makePage(publicBase, "terms", "Terms", "Terms of service for customers, vendors, payments, subscriptions, cancellations, and usage policy.", "/api/public/legal/terms", foodImages.support),
  makePage(publicBase, "refund-policy", "Refund Policy", "Clear refund and cancellation rules for missed meals, late deliveries, and subscription changes.", "/api/public/legal/refunds", foodImages.support),
  makePage(publicBase, "support", "Support", "Customer and vendor support hub with categories, ticket creation, and help content.", "/api/public/support", foodImages.support),
  makePage(publicBase, "track-order", "Track Order", "Public order tracking with OTP/order ID, timeline, ETA, and support escalation.", "/api/public/track-order", foodImages.delivery),
  makePage(publicBase, "become-vendor", "Become Vendor", "Vendor acquisition page with onboarding steps, documents, commission model, and earnings story.", "/api/public/vendor-leads", foodImages.vendor),
  makePage(publicBase, "download-app", "Download App", "Mobile app promotion page with QR, feature highlights, and app store calls to action.", "/api/public/app", foodImages.delivery),
  makePage(publicBase, "community", "Community", "Local food community stories, nutrition campaigns, dabbawala spotlights, and city programs.", "/api/public/community", foodImages.mealPrep),
  makePage(publicBase, "media", "Media", "Press, brand assets, announcements, newsroom, and media contact page.", "/api/public/media", foodImages.vendor),
];

export const authPages = [
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "reset-password", "Reset Password", "Secure password reset flow with OTP verification and password policy guidance.", "/api/auth/reset-password", foodImages.support),
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "verify-otp", "Verify OTP", "Six-digit OTP verification screen with resend timer, paste support, and error handling.", "/api/auth/verify-otp", foodImages.support),
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "verify-email", "Verify Email", "Email verification screen for account activation and secure onboarding.", "/api/auth/verify-email", foodImages.support),
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "resend-otp", "Resend OTP", "Resend OTP workflow with rate limit messaging and alternate channel guidance.", "/api/auth/resend-otp", foodImages.support),
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "two-factor-authentication", "Two Factor Authentication", "Second factor verification for high-risk logins and admin access.", "/api/auth/2fa", foodImages.support),
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "session-expired", "Session Expired", "Session timeout recovery with safe redirect back to the intended page.", "/api/auth/session", foodImages.support),
  makePage({ ...publicBase, role: "Auth", tone: "Security" }, "unauthorized", "Unauthorized", "Forbidden access page for role mismatch, expired JWT, or missing permissions.", "/api/auth/authorize", foodImages.support),
];

export const customerPages = [
  ["profile", "Profile", "Customer identity, preferences, membership status, and profile completion."],
  ["edit-profile", "Edit Profile", "Editable personal information with validation and profile photo state."],
  ["address-book", "Address Book", "Manage delivery addresses with default address, labels, and instructions."],
  ["saved-addresses", "Saved Addresses", "Fast address selection for checkout and subscription delivery slots."],
  ["orders", "Orders", "Searchable customer order history with status filters and support actions."],
  ["orders/:orderId", "Order Details", "Detailed order summary, payment, meal items, timeline, and invoice link."],
  ["live-tracking", "Live Order Tracking", "Map-ready live tracking timeline with driver, ETA, and support action."],
  ["subscriptions", "Subscriptions", "Manage recurring plans, pause dates, renewals, and preferences."],
  ["subscriptions/:subscriptionId", "Subscription Details", "Plan detail, calendar, billing, delivery rules, and pause history."],
  ["wallet", "Wallet", "Wallet balance, top-ups, credits, refunds, and payment methods."],
  ["transactions", "Transactions", "Filterable ledger for orders, refunds, wallet, and subscription payments."],
  ["notifications", "Notifications", "Delivery, payment, support, and offer notifications with read state."],
  ["wishlist", "Wishlist", "Saved meals and plans to compare or subscribe later."],
  ["favorites", "Favorites", "Favorite vendors, cuisines, meal types, and repeat orders."],
  ["reviews", "Reviews", "Customer review history with edit and moderation status."],
  ["ratings", "Ratings", "Rating prompts and historical vendor/meal feedback."],
  ["support-tickets", "Support Tickets", "Ticket list with SLA, status, attachments, and escalation path."],
  ["chat", "Chat", "Support chat shell with conversation history and order context."],
  ["settings", "Settings", "Notification, privacy, dietary, theme, and account settings."],
  ["change-password", "Change Password", "Secure password update with current password and policy hints."],
  ["delete-account", "Delete Account", "Account deletion request with confirmation and data policy notice."],
  ["invoices", "Invoices", "Downloadable invoices for subscriptions and one-time orders."],
  ["payment-methods", "Payment Methods", "Cards, UPI, wallet, default payment, and billing preferences."],
  ["coupons", "Coupons", "Available coupons, eligibility, expiry, and redemption state."],
  ["refer-earn", "Refer & Earn", "Referral code, rewards, invited friends, and campaign status."],
  ["meal-recommendations", "Meal Recommendations", "Personalized meal suggestions based on taste and subscription history."],
  ["ai-nutrition-suggestions", "AI Nutrition Suggestions", "Nutrition recommendations with allergies, goals, and meal balance insights."],
].map(([key, title, description]) => makePage(customerBase, key, title, description, `/api/customer/${key.replaceAll(":", "by-")}`, foodImages.thali));

export const vendorPages = [
  ["today-orders", "Today's Orders", "Operational order queue for preparing and dispatching today's meals."],
  ["pending-orders", "Pending Orders", "Orders waiting for acceptance, prep assignment, or payment confirmation."],
  ["completed-orders", "Completed Orders", "Delivered order history with ratings, timings, and earnings."],
  ["cancelled-orders", "Cancelled Orders", "Cancelled order review with reasons, refunds, and quality signals."],
  ["customers", "Customers", "Subscriber and repeat customer management with preferences."],
  ["customers/:customerId", "Customer Details", "Customer subscription, meal preferences, address, and support context."],
  ["meal-management", "Meal Management", "Manage meals, pricing, availability, photos, and nutrition details."],
  ["meals/create", "Create Meal", "Create a new meal with categories, images, ingredients, and pricing."],
  ["meals/:mealId/edit", "Edit Meal", "Edit menu details, inventory rules, pricing, and availability windows."],
  ["categories", "Categories", "Vendor category mapping and menu organization."],
  ["inventory", "Inventory", "Ingredient stock, low-stock warnings, and prep capacity planning."],
  ["subscriptions", "Subscriptions", "Vendor subscription customers, renewals, pauses, and upcoming demand."],
  ["delivery-tracking", "Delivery Tracking", "Track dispatch status, delivery agents, and customer handoff."],
  ["delivery-routes", "Delivery Routes", "Route planning view for delivery clusters and timing windows."],
  ["drivers", "Drivers", "Driver roster, availability, route assignments, and performance."],
  ["earnings", "Earnings", "Revenue summary, commissions, deductions, and daily payout projections."],
  ["analytics", "Analytics", "Meal performance, repeat rate, rating trends, and demand forecasting."],
  ["reviews", "Reviews", "Customer feedback with reply workflow and issue detection."],
  ["notifications", "Notifications", "Operational alerts for orders, stock, reviews, and payments."],
  ["support", "Support", "Vendor support tickets, onboarding help, and marketplace policies."],
  ["profile", "Profile", "Vendor public profile, rating, cuisine, areas, and brand assets."],
  ["business-settings", "Business Settings", "Kitchen hours, delivery radius, taxes, packaging, and prep capacity."],
  ["bank-details", "Bank Details", "Secure payout bank account and verification status."],
  ["payouts", "Payouts", "Payout schedule, history, invoices, and failed settlement handling."],
  ["documents", "Documents", "KYC, FSSAI, address proof, bank proof, and agreement uploads."],
].map(([key, title, description]) => makePage(vendorBase, key, title, description, `/api/vendor/${key.replaceAll(":", "by-")}`, foodImages.vendor));

export const adminPages = [
  ["customers", "Customers", "Customer management, filters, account status, and support overview."],
  ["customers/:customerId", "Customer Details", "Customer profile, orders, subscriptions, wallet, and tickets."],
  ["vendors", "Vendors", "Vendor management with verification, quality, and operational status."],
  ["vendors/:vendorId", "Vendor Details", "Vendor profile, documents, meals, payouts, orders, and quality metrics."],
  ["approvals", "Approvals", "Vendor, meal, coupon, and document approval queues."],
  ["orders", "Orders", "Marketplace-wide order search, filters, status, and escalation workflows."],
  ["orders/:orderId", "Order Details", "Full order audit trail, payment, delivery, support, and refund context."],
  ["subscriptions", "Subscriptions", "Subscription monitoring, renewals, pauses, churn, and billing state."],
  ["payments", "Payments", "Payment success, failure, refunds, disputes, and reconciliation."],
  ["transactions", "Transactions", "Financial ledger for orders, payouts, commissions, and refunds."],
  ["categories", "Categories", "Food taxonomy, cuisine tags, dietary tags, and display order."],
  ["meals", "Meals", "Meal catalog moderation, search, category, vendor, and visibility controls."],
  ["coupons", "Coupons", "Campaign management, eligibility rules, budgets, and usage reporting."],
  ["cities", "Cities", "City rollout, availability, operating hours, and marketplace state."],
  ["zones", "Zones", "Delivery zones, coverage, pricing rules, and capacity constraints."],
  ["delivery-agents", "Delivery Agents", "Agent roster, status, routes, ratings, and assignment history."],
  ["reports", "Reports", "Scheduled reports, exports, saved views, and business performance."],
  ["analytics", "Analytics", "Marketplace analytics for growth, retention, fulfillment, and quality."],
  ["revenue-dashboard", "Revenue Dashboard", "GMV, net revenue, commission, payout, refund, and cohort views."],
  ["support-tickets", "Support Tickets", "Ticket queue with SLA, priority, assignment, and escalation."],
  ["notifications", "Notifications", "System announcements, targeted campaigns, and operational alerts."],
  ["cms", "CMS", "Manage website content, FAQs, policy pages, blog, and support articles."],
  ["banner-management", "Banner Management", "Homepage, app, campaign, and city-specific banner controls."],
  ["roles", "Roles", "Role definitions for admin, support, operations, finance, and content teams."],
  ["permissions", "Permissions", "Fine-grained permission matrix for modules and actions."],
  ["audit-logs", "Audit Logs", "Security and operational audit trail for sensitive admin actions."],
  ["settings", "Settings", "Platform settings for fees, support, delivery, payments, and feature flags."],
  ["system-health", "System Health", "Service uptime, API latency, queue health, errors, and integrations."],
].map(([key, title, description]) => makePage(adminBase, key, title, description, `/api/admin/${key.replaceAll(":", "by-")}`, foodImages.support));

export const statusPanels = {
  loading: "Skeleton rows and metric cards display while the API request is pending.",
  empty: "When no data exists, the page provides a clear reason and a useful next action.",
  error: "API failures show a human-readable recovery message, retry action, and support path.",
};
