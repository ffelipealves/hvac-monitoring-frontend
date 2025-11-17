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

type HumidityChartProps = {
  data: MonitoringPayload[];
};

export default function HumidityChart({ data }: HumidityChartProps) {
  const labels = data.map((d) =>
    new Date(d.timestamp).toLocaleTimeString("pt-BR")
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "Umidade",
        data: data.map((d) => d.humidity),
        borderColor: "rgb(59, 130, 246)", // azul-500
        backgroundColor: "rgba(147, 197, 253, 0.4)", // azul-300 com opacity
        fill: true,
        tension: 0.3,
      },
    ],
  };

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,

  interaction: {
    mode: "index" as const,
    intersect: false,
  },

  hover: {
    mode: "index" as const,
    intersect: false,
  },

  plugins: {
    legend: { display: false },
  },

  scales: {
    y: {
      ticks: {
        callback: (value: string | number) => `${value} %`,
      },
    },
  },
};



  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>💧 Umidade</CardTitle>
      </CardHeader>

      <CardContent className="h-[250px]">
        <Line data={chartData} options={chartOptions} />
      </CardContent>
    </Card>
  );
}
