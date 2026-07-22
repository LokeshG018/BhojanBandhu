import {
  FiMapPin,
  FiClock,
  FiPhone,
  FiPackage,
  FiCheckCircle,
  FiTruck,
  FiNavigation,
  FiMessageCircle,
} from "react-icons/fi";

const timeline = [
  {
    title: "Order Confirmed",
    time: "12:05 PM",
    completed: true,
  },
  {
    title: "Meal is Being Prepared",
    time: "12:18 PM",
    completed: true,
  },
  {
    title: "Out for Delivery",
    time: "12:42 PM",
    completed: true,
  },
  {
    title: "Arriving Soon",
    time: "Estimated 1:05 PM",
    completed: false,
  },
];

export default function DeliveryTracking() {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex flex-col gap-2">

        <h1 className="text-3xl font-extrabold text-stone-900">

          Live Delivery Tracking

        </h1>

        <p className="text-stone-500">

          Track your order in real time and stay updated on every stage.

        </p>

      </div>

      {/* Status Cards */}

      <div className="grid gap-6 lg:grid-cols-3">

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <FiTruck className="text-2xl text-orange-600" />

            <div>

              <p className="text-sm text-stone-500">

                Delivery Status

              </p>

              <h3 className="text-xl font-bold">

                Out for Delivery

              </h3>

            </div>

          </div>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <FiClock className="text-2xl text-orange-600" />

            <div>

              <p className="text-sm text-stone-500">

                Estimated Arrival

              </p>

              <h3 className="text-xl font-bold">

                1:05 PM

              </h3>

            </div>

          </div>

        </div>

        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <div className="flex items-center gap-3">

            <FiPackage className="text-2xl text-orange-600" />

            <div>

              <p className="text-sm text-stone-500">

                Order ID

              </p>

              <h3 className="text-xl font-bold">

                ORD-1048

              </h3>

            </div>

          </div>

        </div>

      </div>

      {/* Map & Details */}

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">

        {/* Map */}

        <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

          <h2 className="text-xl font-bold">

            Delivery Route

          </h2>

          <div className="mt-5 flex h-96 items-center justify-center rounded-3xl bg-stone-100">

            <div className="text-center">

              <FiNavigation className="mx-auto text-6xl text-orange-600" />

              <p className="mt-4 text-stone-500">

                Google Maps integration will appear here.

              </p>

            </div>

          </div>

        </section>

        {/* Driver */}

        <section className="space-y-6">

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold">

              Delivery Partner

            </h2>

            <div className="mt-5 flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-2xl font-bold text-white">

                R

              </div>

              <div>

                <h3 className="font-bold">

                  Rahul Sharma

                </h3>

                <p className="text-sm text-stone-500">

                  Delivery Executive

                </p>

              </div>

            </div>

            <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-600 py-3 font-bold text-white hover:bg-orange-700">

              <FiPhone />

              Call Partner

            </button>

          </div>

          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold">

              Delivery Address

            </h2>

            <div className="mt-4 flex gap-3">

              <FiMapPin className="mt-1 text-orange-600" />

              <p className="text-stone-600">

                24 IT Park Road,
                Nagpur,
                Maharashtra 440001

              </p>

            </div>

          </div>

        </section>

      </div>

      {/* Timeline */}

      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <h2 className="text-xl font-bold">

          Delivery Timeline

        </h2>

        <div className="mt-6 space-y-5">

          {timeline.map((step) => (

            <div
              key={step.title}
              className="flex gap-4"
            >

              <div>

                {step.completed ? (

                  <FiCheckCircle className="text-2xl text-green-600" />

                ) : (

                  <div className="h-6 w-6 rounded-full border-4 border-orange-600" />

                )}

              </div>

              <div>

                <h3 className="font-bold">

                  {step.title}

                </h3>

                <p className="text-sm text-stone-500">

                  {step.time}

                </p>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Support */}

      <section className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>

            <h2 className="text-xl font-bold">

              Need Help?

            </h2>

            <p className="mt-2 text-stone-500">

              Contact our support team if your order is delayed or you need assistance.

            </p>

          </div>

          <button className="flex items-center justify-center gap-2 rounded-2xl bg-orange-600 px-6 py-3 font-bold text-white hover:bg-orange-700">

            <FiMessageCircle />

            Contact Support

          </button>

        </div>

      </section>

    </div>
  );
}