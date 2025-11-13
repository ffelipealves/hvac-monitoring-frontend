"use client";

import { MonitoringPayload } from "@/types/monitoringPayload";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type TemperatureChartProps = {
  data: MonitoringPayload[];
};

export default function TemperatureChart({ data }: TemperatureChartProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow w-full">
      <h2 className="text-lg font-semibold mb-3">🌡️ Temperatura</h2>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(ts) => new Date(ts).toLocaleTimeString()}
          />
          <YAxis unit="°C" />
          <Tooltip
            labelFormatter={(ts) => new Date(ts).toLocaleString()}
            formatter={(value) => [`${value} °C`, "Temperatura"]}
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#ef4444"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
