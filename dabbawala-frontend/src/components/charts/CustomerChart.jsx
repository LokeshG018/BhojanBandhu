import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    month: "Jan",
    customers: 120,
    active: 95,
  },
  {
    month: "Feb",
    customers: 180,
    active: 150,
  },
  {
    month: "Mar",
    customers: 260,
    active: 220,
  },
  {
    month: "Apr",
    customers: 340,
    active: 295,
  },
  {
    month: "May",
    customers: 470,
    active: 410,
  },
  {
    month: "Jun",
    customers: 610,
    active: 560,
  },
  {
    month: "Jul",
    customers: 760,
    active: 690,
  },
];

export default function CustomerChart() {
  return (
    <div className="h-96 w-full">

      <ResponsiveContainer width="100%" height="100%">

        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 20,
            left: 0,
            bottom: 0,
          }}
        >

          <defs>

            <linearGradient
              id="customerGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#f97316"
                stopOpacity={0.8}
              />

              <stop
                offset="95%"
                stopColor="#f97316"
                stopOpacity={0}
              />

            </linearGradient>

            <linearGradient
              id="activeGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#22c55e"
                stopOpacity={0.8}
              />

              <stop
                offset="95%"
                stopColor="#22c55e"
                stopOpacity={0}
              />

            </linearGradient>

          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e7e5e4"
          />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Area
            type="monotone"
            dataKey="customers"
            stroke="#f97316"
            strokeWidth={3}
            fill="url(#customerGradient)"
            name="Registered Customers"
          />

          <Area
            type="monotone"
            dataKey="active"
            stroke="#22c55e"
            strokeWidth={3}
            fill="url(#activeGradient)"
            name="Active Customers"
          />

        </AreaChart>

      </ResponsiveContainer>

    </div>
  );
}