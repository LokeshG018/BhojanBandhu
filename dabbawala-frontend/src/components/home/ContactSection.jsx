import { useState } from "react";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
} from "react-icons/fi";

import Button from "../common/Button";
import Card from "../common/Card";
import Input from "../common/Input";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(form);

    // TODO:
    // POST /api/contact
  };

  return (
    <section
      id="contact"
      className="bg-stone-50 py-24"
    >
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
            Contact Us
          </span>

          <h2 className="mt-6 text-5xl font-black text-stone-900">

            We'd Love To Hear From You

          </h2>

          <p className="mt-5 text-lg leading-8 text-stone-600">

            Have questions about subscriptions,
            vendors, deliveries or partnerships?
            Our team is ready to help.

          </p>

        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Information */}

          <div className="space-y-6">

            <Card
              title="Get In Touch"
              subtitle="Reach us anytime."
            >

              <div className="space-y-6">

                <InfoItem
                  icon={<FiPhone />}
                  title="Phone"
                  value="+91 98765 43210"
                />

                <InfoItem
                  icon={<FiMail />}
                  title="Email"
                  value="support@bhojanbandhu.com"
                />

                <InfoItem
                  icon={<FiMapPin />}
                  title="Office"
                  value="Nagpur, Maharashtra, India"
                />

                <InfoItem
                  icon={<FiClock />}
                  title="Business Hours"
                  value="Mon - Sat • 8:00 AM - 8:00 PM"
                />

              </div>

            </Card>

            {/* Map Placeholder */}

            <Card
              padding="none"
              className="overflow-hidden"
            >

              <div className="flex h-72 items-center justify-center bg-stone-200">

                <div className="text-center">

                  <FiMapPin
                    className="mx-auto text-5xl text-orange-600"
                  />

                  <p className="mt-3 font-semibold text-stone-700">

                    Google Maps Integration

                  </p>

                </div>

              </div>

            </Card>

          </div>

          {/* Contact Form */}

          <Card
            title="Send Message"
            subtitle="We'll respond within 24 hours."
          >

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <Input
                label="Full Name"
                value={form.name}
                onChange={(e) =>
                  handleChange("name", e.target.value)
                }
                placeholder="John Doe"
              />

              <Input
                label="Email Address"
                type="email"
                value={form.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                placeholder="john@example.com"
              />

              <Input
                label="Subject"
                value={form.subject}
                onChange={(e) =>
                  handleChange("subject", e.target.value)
                }
                placeholder="How can we help?"
              />

              <div>

                <label className="mb-2 block text-sm font-semibold text-stone-700">
                  Message
                </label>

                <textarea
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    handleChange("message", e.target.value)
                  }
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-stone-300 p-4 outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                />

              </div>

              <Button
                type="submit"
                fullWidth
                rightIcon={<FiSend />}
              >
                Send Message
              </Button>

            </form>

          </Card>

        </div>

      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */

function InfoItem({
  icon,
  title,
  value,
}) {
  return (
    <div className="flex gap-4">

      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-2xl text-orange-600">

        {icon}

      </div>

      <div>

        <h3 className="font-bold text-stone-900">

          {title}

        </h3>

        <p className="mt-1 text-stone-600">

          {value}

        </p>

      </div>

    </div>
  );
}