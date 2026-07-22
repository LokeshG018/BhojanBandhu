import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  {
    month: "Jan",
    revenue: 220000,
    profit: 48000,
  },
  {
    month: "Feb",
    revenue: 265000,
    profit: 62000,
  },
  {
    month: "Mar",
    revenue: 310000,
    profit: 79000,
  },
  {
    month: "Apr",
    revenue: 420000,
    profit: 102000,
  },
  {
    month: "May",
    revenue: 510000,
    profit: 128000,
  },
  {
    month: "Jun",
    revenue: 640000,
    profit: 165000,
  },
  {
    month: "Jul",
    revenue: 760000,
    profit: 201000,
  },
];

const currencyFormatter = (value) =>
  `₹${(value / 1000).toFixed(0)}K`;

export default function RevenueChart() {
  return (
    <div className="h-96 w-full">

      <ResponsiveContainer width="100%" height="100%">

        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 25,
            left: 10,
            bottom: 5,
          }}
        >

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e7e5e4"
          />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 13 }}
          />

          <YAxis
            tickFormatter={currencyFormatter}
            tick={{ fontSize: 13 }}
          />

          <Tooltip
            formatter={(value) => [
              `₹${Number(value).toLocaleString("en-IN")}`,
            ]}
            labelStyle={{
              fontWeight: "bold",
            }}
          />

          <Legend />

          <Line
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#f97316"
            strokeWidth={4}
            dot={{
              r: 5,
            }}
            activeDot={{
              r: 8,
            }}
          />

          <Line
            type="monotone"
            dataKey="profit"
            name="Profit"
            stroke="#16a34a"
            strokeWidth={4}
            dot={{
              r: 5,
            }}
            activeDot={{
              r: 8,
            }}
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}