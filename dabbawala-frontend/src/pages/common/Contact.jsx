import { useState } from "react";
import {
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { toast } from "react-hot-toast";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Customer Support",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.message
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      // Backend API
      // await contactService.sendMessage(formData);

      console.log(formData);

      toast.success(
        "Your message has been sent successfully."
      );

      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "Customer Support",
        message: "",
      });
    } catch (error) {
      toast.error("Unable to send your message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-orange-50">

      {/* Hero */}

      <section className="bg-stone-950 text-white">

        <div className="mx-auto max-w-7xl px-6 py-20">

          <span className="rounded-full bg-orange-600 px-4 py-2 text-sm font-bold">
            Contact Us
          </span>

          <h1 className="mt-8 text-5xl font-extrabold">
            We'd Love to Hear From You
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-stone-300">
            Whether you're a customer looking for support,
            a vendor wanting to join our marketplace,
            or a business interested in partnerships,
            our team is here to help.
          </p>

        </div>

      </section>

      {/* Contact Cards */}

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <FiPhone
              size={34}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              Call Us
            </h3>

            <p className="mt-3 text-stone-600">
              +91 98765 43210
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <FiMail
              size={34}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              Email
            </h3>

            <p className="mt-3 text-stone-600">
              hello@bhojanbandhu.in
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <FiMapPin
              size={34}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              Office
            </h3>

            <p className="mt-3 text-stone-600">
              Pune, Maharashtra
            </p>

          </div>

          <div className="rounded-3xl bg-white p-8 shadow-sm">

            <FiClock
              size={34}
              className="text-orange-600"
            />

            <h3 className="mt-5 text-xl font-bold">
              Working Hours
            </h3>

            <p className="mt-3 text-stone-600">
              Mon - Sat
              <br />
              9:00 AM - 8:00 PM
            </p>

          </div>

        </div>

      </section>

      {/* Contact Form */}

      <section className="mx-auto max-w-7xl px-6 pb-20">

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">

          <div>

            <h2 className="text-4xl font-extrabold">
              Send us a Message
            </h2>

            <p className="mt-4 text-lg leading-8 text-stone-600">
              Fill out the form and our team will contact
              you within 24 hours.
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-white p-8 shadow-lg"
          >

            <div className="grid gap-5 md:grid-cols-2">

              <div>

                <label className="font-semibold">
                  Full Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
                  placeholder="John Doe"
                />

              </div>

              <div>

                <label className="font-semibold">
                  Email *
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
                  placeholder="john@example.com"
                />

              </div>

              <div>

                <label className="font-semibold">
                  Phone
                </label>

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
                  placeholder="+91 9876543210"
                />

              </div>

              <div>

                <label className="font-semibold">
                  Subject
                </label>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
                >
                  <option>Customer Support</option>
                  <option>Vendor Registration</option>
                  <option>Business Partnership</option>
                  <option>Complaint</option>
                  <option>Feedback</option>
                </select>

              </div>
                            <div className="md:col-span-2">

                <label className="font-semibold">
                  Message *
                </label>

                <textarea
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-stone-300 px-4 py-3 outline-none focus:border-orange-500"
                  placeholder="Write your message here..."
                />

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className={`mt-8 flex w-full items-center justify-center gap-2 rounded-full px-6 py-4 font-bold text-white transition ${
                loading
                  ? "cursor-not-allowed bg-orange-400"
                  : "bg-orange-600 hover:bg-orange-700"
              }`}
            >
              <FiSend />

              {loading
                ? "Sending..."
                : "Send Message"}
            </button>

          </form>

        </div>

      </section>

      {/* FAQ / Support */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="rounded-[2rem] border border-stone-200 bg-orange-50 p-10">

            <h2 className="text-4xl font-extrabold">
              Need Immediate Help?
            </h2>

            <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-600">
              Our support team is available during business hours to assist
              customers, vendors, and partners with registration,
              subscriptions, deliveries, payments, and technical issues.
            </p>

            <div className="mt-10 grid gap-6 md:grid-cols-3">

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h3 className="font-bold text-orange-600">
                  Customer Support
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Help regarding meals, subscriptions,
                  cancellations, refunds and deliveries.
                </p>

              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h3 className="font-bold text-orange-600">
                  Vendor Support
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Assistance with onboarding,
                  business verification,
                  menu management,
                  and payouts.
                </p>

              </div>

              <div className="rounded-2xl bg-white p-6 shadow-sm">

                <h3 className="font-bold text-orange-600">
                  Business Partnerships
                </h3>

                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Interested in collaborating with
                  BhojanBandhu?
                  We'd love to hear your ideas.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* Map */}

      <section className="bg-stone-100 py-20">

        <div className="mx-auto max-w-7xl px-6">

          <div className="overflow-hidden rounded-[2rem] border border-stone-300 bg-white">

            <div className="flex h-96 items-center justify-center">

              <div className="text-center">

                <FiMapPin
                  size={70}
                  className="mx-auto text-orange-600"
                />

                <h3 className="mt-5 text-3xl font-bold">
                  Office Location
                </h3>

                <p className="mt-3 text-stone-600">
                  Pune, Maharashtra, India
                </p>

                <p className="mt-2 text-sm text-stone-500">
                  Google Maps integration can be added here.
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="bg-stone-950 py-24 text-center text-white">

        <div className="mx-auto max-w-4xl px-6">

          <h2 className="text-5xl font-extrabold">
            Let's Build Better Food Experiences Together
          </h2>

          <p className="mt-6 text-lg leading-8 text-stone-300">
            Whether you're ordering healthy homemade meals,
            growing your food business,
            or partnering with us,
            we're here to help.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="tel:+919876543210"
              className="rounded-full bg-orange-600 px-8 py-4 font-bold transition hover:bg-orange-700"
            >
              Call Now
            </a>

            <a
              href="mailto:hello@bhojanbandhu.in"
              className="rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >
              Email Us
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Contact;