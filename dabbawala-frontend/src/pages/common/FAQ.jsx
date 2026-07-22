import { FiHelpCircle } from "react-icons/fi";

const faqs = [
  {
    question: "How do I subscribe to daily meals?",
    answer:
      "Create an account, browse available vendors, choose a meal plan, select your delivery schedule, and complete your payment.",
  },
  {
    question: "Can I pause or resume my subscription?",
    answer:
      "Yes. Customers can pause, resume, or cancel subscriptions anytime before the daily cut-off time.",
  },
  {
    question: "Are all vendors verified?",
    answer:
      "Yes. Every vendor goes through identity verification, food quality checks, and document approval before joining the platform.",
  },
  {
    question: "Can I order without a subscription?",
    answer:
      "Yes. BhojanBandhu supports both one-time meal orders and recurring subscriptions.",
  },
  {
    question: "Which payment methods are supported?",
    answer:
      "UPI, Debit Card, Credit Card, Net Banking, Wallets, and Cash on Delivery (where available).",
  },
  {
    question: "Can vendors update their daily menu?",
    answer:
      "Yes. Vendors can manage breakfast, lunch, dinner, pricing, meal availability, and daily specials directly from their dashboard.",
  },
  {
    question: "How do I become a vendor?",
    answer:
      "Register as a Vendor, upload the required business documents, complete verification, and start publishing your meals.",
  },
  {
    question: "Can I track my delivery?",
    answer:
      "Yes. Every confirmed order includes live delivery tracking and real-time status updates.",
  },
  {
    question: "How are refunds handled?",
    answer:
      "Refunds are processed according to our cancellation policy and are usually credited within 5–7 business days.",
  },
  {
    question: "Is my personal data secure?",
    answer:
      "Yes. BhojanBandhu uses secure authentication, encrypted communication, and role-based access control to protect customer information.",
  },
];

function FAQ() {
  return (
    <main className="bg-orange-50">
      {/* Hero */}

      <section className="bg-stone-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold">
            Frequently Asked Questions
          </span>

          <h1 className="mt-8 text-5xl font-extrabold">
            Everything You Need to Know
          </h1>

          <p className="mt-6 text-lg leading-8 text-stone-300">
            Find answers to the most common questions about BhojanBandhu,
            subscriptions, vendors, deliveries, and payments.
          </p>
        </div>
      </section>

      {/* FAQs */}

      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between">
                <div className="flex items-center gap-3">
                  <FiHelpCircle className="text-orange-600" size={22} />

                  <span className="text-lg font-bold text-stone-900">
                    {faq.question}
                  </span>
                </div>

                <span className="text-2xl font-bold text-orange-600 group-open:rotate-45 transition">
                  +
                </span>
              </summary>

              <p className="mt-5 leading-8 text-stone-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Still Need Help */}

      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-orange-50 px-8 py-16 text-center">
          <h2 className="text-4xl font-extrabold text-stone-900">
            Still Have Questions?
          </h2>

          <p className="mt-5 text-lg leading-8 text-stone-600">
            Our support team is always ready to help customers,
            vendors, and business partners.
          </p>

          <a
            href="/contact"
            className="mt-8 inline-block rounded-full bg-orange-600 px-8 py-4 font-bold text-white transition hover:bg-orange-700"
          >
            Contact Support
          </a>
        </div>
      </section>
    </main>
  );
}

export default FAQ;