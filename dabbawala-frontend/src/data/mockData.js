export const mealPlans = [
  {
    name: "Balanced Ghar Ka Khana",
    price: "₹2,499",
    period: "/month",
    tag: "Most loved",
    meals: "22 lunches",
    description: "Rotis, dal, sabzi, rice, salad, and weekly regional specials.",
    features: ["Home-style cooking", "Pause anytime", "Veg and Jain options"],
  },
  {
    name: "Protein Plus Tiffin",
    price: "₹3,199",
    period: "/month",
    tag: "Fitness",
    meals: "26 meals",
    description: "High-protein Indian meals with calorie-aware portions.",
    features: ["Macro friendly", "Paneer/egg add-ons", "Evening delivery"],
  },
  {
    name: "Family Dinner Plan",
    price: "₹5,999",
    period: "/month",
    tag: "Family",
    meals: "Dinner for 3-4",
    description: "Fresh dinner boxes for families who want reliable daily food.",
    features: ["Custom portions", "Weekly menu", "Priority support"],
  },
];

export const vendors = [
  { name: "Aai's Kitchen", area: "Baner", rating: "4.8", speciality: "Maharashtrian thali", orders: "1.8k" },
  { name: "Rasoi by Neha", area: "Kothrud", rating: "4.7", speciality: "North Indian tiffin", orders: "1.2k" },
  { name: "Healthy Handi", area: "Hinjewadi", rating: "4.9", speciality: "Protein meals", orders: "980" },
];

export const testimonials = [
  { name: "Ananya S.", role: "Software Engineer", quote: "I stopped skipping lunch. The subscription is simple, consistent, and actually feels homemade." },
  { name: "Rahul M.", role: "Student", quote: "Affordable plans, clear delivery updates, and no daily ordering headache." },
  { name: "Meera Kitchen", role: "Vendor", quote: "The dashboard makes orders, subscriptions, and earnings easier to manage every morning." },
];

export const stats = [
  { label: "Meals delivered", value: "42k+" },
  { label: "Verified kitchens", value: "320+" },
  { label: "Average rating", value: "4.8/5" },
  { label: "On-time delivery", value: "96%" },
];

export const customerOrders = [
  { id: "ORD-1048", meal: "Balanced Ghar Ka Khana", vendor: "Aai's Kitchen", status: "Out for delivery", eta: "12:45 PM", amount: "₹129" },
  { id: "ORD-1047", meal: "Paneer Protein Bowl", vendor: "Healthy Handi", status: "Delivered", eta: "Yesterday", amount: "₹179" },
  { id: "ORD-1046", meal: "Family Dinner Thali", vendor: "Rasoi by Neha", status: "Delivered", eta: "Mon", amount: "₹349" },
];

export const vendorOrders = [
  { id: "#8912", customer: "Ananya Sharma", meal: "Veg thali", slot: "12:30 PM", status: "Preparing" },
  { id: "#8913", customer: "Rahul Mehta", meal: "Protein tiffin", slot: "1:00 PM", status: "Packed" },
  { id: "#8914", customer: "Priya Kulkarni", meal: "Jain lunch", slot: "12:45 PM", status: "Accepted" },
];

export const adminMetrics = [
  { label: "Active users", value: "8,420", change: "+12%" },
  { label: "Vendor approvals", value: "34", change: "8 pending" },
  { label: "Daily orders", value: "1,284", change: "+7%" },
  { label: "Revenue", value: "₹18.6L", change: "+15%" },
];
