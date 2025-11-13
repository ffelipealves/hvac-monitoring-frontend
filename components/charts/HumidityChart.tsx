"use client";

import { MonitoringPayload } from "@/types/monitoringPayload";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type HumidityChartProps = {
  data: MonitoringPayload[];
};

export default function HumidityChart({ data }: HumidityChartProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow w-full">
      <h2 className="text-lg font-semibold mb-3">💧 Umidade</h2>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(ts) => new Date(ts).toLocaleTimeString()}
          />
          <YAxis unit="%" />
          <Tooltip
            labelFormatter={(ts) => new Date(ts).toLocaleString()}
            formatter={(value) => [`${value} %`, "Umidade"]}
          />
          <Area
            type="monotone"
            dataKey="humidity"
            stroke="#3b82f6"
            fill="#93c5fd"
            fillOpacity={0.5}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
