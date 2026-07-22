import {
  FiStar,
  FiMapPin,
} from "react-icons/fi";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Customer",
    location: "Nagpur",
    image: "https://i.pravatar.cc/150?img=12",
    rating: 5,
    review:
      "BhojanBandhu helped me find a reliable tiffin provider near my office. The food is always fresh and delivered on time.",
  },
  {
    name: "Sneha Patil",
    role: "Vendor",
    location: "Pune",
    image: "https://i.pravatar.cc/150?img=23",
    rating: 5,
    review:
      "Managing orders and subscriptions has become effortless. My customer base has grown significantly after joining the platform.",
  },
  {
    name: "Amit Verma",
    role: "Corporate Customer",
    location: "Mumbai",
    image: "https://i.pravatar.cc/150?img=35",
    rating: 5,
    review:
      "Our employees use BhojanBandhu daily. The platform is reliable, transparent, and offers excellent meal choices.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
            Testimonials
          </span>

          <h2 className="mt-6 text-5xl font-black text-stone-900">
            Loved By Customers
            <span className="block text-orange-600">
              Trusted By Vendors
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-stone-600">
            Thousands of customers and vendors rely on
            BhojanBandhu every day for fresh meals and
            seamless delivery management.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (

            <div
              key={item.name}
              className="rounded-3xl border border-stone-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              {/* Rating */}

              <div className="flex gap-1">

                {[...Array(item.rating)].map((_, index) => (

                  <FiStar
                    key={index}
                    className="fill-orange-400 text-orange-400"
                  />

                ))}

              </div>

              {/* Review */}

              <p className="mt-6 leading-8 text-stone-600">

                "{item.review}"

              </p>

              {/* User */}

              <div className="mt-8 flex items-center gap-4">

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover"
                />

                <div>

                  <h3 className="font-bold text-stone-900">

                    {item.name}

                  </h3>

                  <p className="text-sm text-orange-600">

                    {item.role}

                  </p>

                  <p className="mt-1 flex items-center gap-1 text-sm text-stone-500">

                    <FiMapPin />

                    {item.location}

                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}