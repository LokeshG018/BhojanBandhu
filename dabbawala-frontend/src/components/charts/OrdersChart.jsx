import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  {
    month: "Jan",
    completed: 320,
    pending: 48,
    cancelled: 12,
  },
  {
    month: "Feb",
    completed: 420,
    pending: 56,
    cancelled: 15,
  },
  {
    month: "Mar",
    completed: 510,
    pending: 61,
    cancelled: 18,
  },
  {
    month: "Apr",
    completed: 640,
    pending: 70,
    cancelled: 21,
  },
  {
    month: "May",
    completed: 760,
    pending: 66,
    cancelled: 17,
  },
  {
    month: "Jun",
    completed: 890,
    pending: 72,
    cancelled: 20,
  },
  {
    month: "Jul",
    completed: 1020,
    pending: 58,
    cancelled: 14,
  },
];

export default function OrdersChart() {
  return (
    <div className="h-96 w-full">

      <ResponsiveContainer width="100%" height="100%">

        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 5,
          }}
        >

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#e7e5e4"
          />

          <XAxis dataKey="month" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="completed"
            fill="#16a34a"
            radius={[8, 8, 0, 0]}
            name="Completed"
          />

          <Bar
            dataKey="pending"
            fill="#f97316"
            radius={[8, 8, 0, 0]}
            name="Pending"
          />

          <Bar
            dataKey="cancelled"
            fill="#ef4444"
            radius={[8, 8, 0, 0]}
            name="Cancelled"
          />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}