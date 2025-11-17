"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MonitoringPayload } from "@/types/monitoringPayload";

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

// ==========================
// Utils
// ==========================

function rmsFromPayload(arr?: number[]): number {
  if (!arr || arr.length === 0) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

function generateSyntheticWaveform(
  rms: number,
  samples = 200,
  frequency = 60,
  phase = 0
) {
  const peak = rms * Math.sqrt(2);
  const totalTime = 3 / frequency;

  const labels: number[] = [];
  const values: number[] = [];

  for (let i = 0; i < samples; i++) {
    const t = (i / samples) * totalTime;
    labels.push(i);
    values.push(peak * Math.sin(2 * Math.PI * frequency * t + phase));
  }

  return { labels, values };
}

type SineChartProps = {
  data: MonitoringPayload[]; // lista de payloads reais
};

export default function SineChart({ data }: SineChartProps) {
  // Caso a lista venha vazia
  if (!data || data.length === 0) {
    return <div>Nenhum payload disponível.</div>;
  }

  // Pega o payload mais recente
  const latest = data[0];

  const voltageRms = rmsFromPayload(latest.voltage as number[]);
  const currentRms = rmsFromPayload(latest.current as number[]);

  // Gera senoides
  const voltageWave = generateSyntheticWaveform(voltageRms, 300, 60, 0);
  const currentWave = generateSyntheticWaveform(currentRms, 300, 60, -Math.PI / 6);

  const chartData = {
    labels: voltageWave.labels,
    datasets: [
      {
        label: "Tensão (V) — Senoide Sintética",
        data: voltageWave.values,
        borderColor: "rgb(239, 68, 68)", // red-500
        backgroundColor: "rgba(239, 68, 68, 0.3)",
        tension: 0.3,
        fill: true,
        pointRadius: 0,
      },
      {
        label: "Corrente (A) — Senoide Sintética",
        data: currentWave.values,
        borderColor: "rgb(59, 130, 246)", // blue-500
        backgroundColor: "rgba(147, 197, 253, 0.3)",
        tension: 0.3,
        fill: true,
        pointRadius: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true } },
    scales: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      y: { ticks: { callback: (v: any) => `${v}` } },
    },
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>📈 Senoides Sintéticas (Baseadas no Payload)</CardTitle>
      </CardHeader>

      <CardContent className="h-[300px]">
        <Line data={chartData} options={chartOptions} />
      </CardContent>
    </Card>
  );
}
