"use client";

import { MonitoringPayload } from "@/types/monitoringPayload";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type PowerChartProps = {
  data: MonitoringPayload[];
};

export default function PowerConsumptionChart({ data }: PowerChartProps) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow w-full">
      <h2 className="text-lg font-semibold mb-3">⚡ Consumo de Energia</h2>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="timestamp"
            tickFormatter={(ts) => new Date(ts).toLocaleTimeString()}
          />
          <YAxis unit="W" />
          <Tooltip
            labelFormatter={(ts) => new Date(ts).toLocaleString()}
            formatter={(value) => [`${value} W`, "Consumo"]}
          />
          <Bar dataKey="power_consumption" fill="#22c55e" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
