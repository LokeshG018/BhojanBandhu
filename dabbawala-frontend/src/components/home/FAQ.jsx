import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

const faqs = [
  {
    question: "What is BhojanBandhu?",
    answer:
      "BhojanBandhu is an online marketplace that connects customers with verified local tiffin providers and home chefs for fresh daily meals.",
  },
  {
    question: "How do I subscribe to a meal plan?",
    answer:
      "Browse available meal plans, choose the provider that fits your needs, select your preferred plan, and complete the payment online.",
  },
  {
    question: "Can I cancel or pause my subscription?",
    answer:
      "Yes. Customers can pause, renew, or cancel subscriptions directly from their dashboard based on the provider's cancellation policy.",
  },
  {
    question: "How are payments handled?",
    answer:
      "Payments are processed securely through integrated payment gateways. You can also enable Cash on Delivery where available.",
  },
  {
    question: "Can vendors manage their own menus?",
    answer:
      "Yes. Vendors have their own dashboard where they can manage meals, pricing, availability, orders, and customer subscriptions.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Real-time delivery tracking is available from your customer dashboard once your meal is out for delivery.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(0);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="bg-white py-24"
    >
      <div className="mx-auto max-w-4xl px-4">

        {/* Heading */}

        <div className="mb-16 text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
            FAQ
          </span>

          <h2 className="mt-6 text-5xl font-black text-stone-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-lg leading-8 text-stone-600">
            Everything you need to know about BhojanBandhu.
          </p>

        </div>

        {/* Accordion */}

        <div className="space-y-5">

          {faqs.map((item, index) => {

            const open = active === index;

            return (

              <motion.div
                key={index}
                layout
                className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm"
              >

                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >

                  <h3 className="text-lg font-bold text-stone-900">

                    {item.question}

                  </h3>

                  <motion.div
                    animate={{
                      rotate: open ? 180 : 0,
                    }}
                  >

                    <FiChevronDown
                      size={24}
                      className="text-orange-600"
                    />

                  </motion.div>

                </button>

                <AnimatePresence>

                  {open && (

                    <motion.div
                      initial={{
                        height: 0,
                        opacity: 0,
                      }}
                      animate={{
                        height: "auto",
                        opacity: 1,
                      }}
                      exit={{
                        height: 0,
                        opacity: 0,
                      }}
                      transition={{
                        duration: 0.25,
                      }}
                    >

                      <div className="border-t border-stone-200 px-6 py-5">

                        <p className="leading-7 text-stone-600">

                          {item.answer}

                        </p>

                      </div>

                    </motion.div>

                  )}

                </AnimatePresence>

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}