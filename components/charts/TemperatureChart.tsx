"use client";

import { MonitoringPayload } from "@/types/monitoringPayload";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

type TemperatureChartProps = {
  data: MonitoringPayload[];
};

export default function TemperatureChart({ data }: TemperatureChartProps) {
  const labels = data.map((d) =>
    new Date(d.timestamp).toLocaleTimeString("pt-BR")
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "Temperatura",
        data: data.map((d) => d.temperature),
        borderColor: "rgb(239, 68, 68)", // vermelho-500
        backgroundColor: "rgba(239, 68, 68, 0.2)",
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        ticks: {
          callback: (value: string | number) => `${value} °C`,
        },
      },
    },
  };
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>🌡️ Temperatura</CardTitle>
      </CardHeader>

      <CardContent className="h-[250px]">
        <Line data={chartData} options={chartOptions} />
      </CardContent>
    </Card>
  );
}
