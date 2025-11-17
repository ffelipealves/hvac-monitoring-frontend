"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getMonitoringPayloadsByAirConditioner } from "@/lib/api/monitoringPayload";
import { MonitoringPayload } from "@/types/monitoringPayload";
import TemperatureChart from "@/components/charts/TemperatureChart";
import HumidityChart from "@/components/charts/HumidityChart";
import PowerConsumptionChart from "@/components/charts/PowerConsumptionChart";
import SineChart from "@/components/charts/SineChart";

export default function PayloadPage() {
  const { airConditionersId } = useParams();
  const [payloads, setPayloads] = useState<MonitoringPayload[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!airConditionersId) return;
    getMonitoringPayloadsByAirConditioner(Number(airConditionersId))
      .then(setPayloads)
      .finally(() => setLoading(false));
  }, [airConditionersId]);

  useEffect(()=>{
    console.log(payloads)
  },[payloads])

  if (loading) return <p className="p-6">Carregando...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">
        Payloads do Ar-Condicionado #{airConditionersId}
      </h1>

      {payloads.length === 0 ? (
        <p>Nenhum payload encontrado.</p>
      ) : (
        <div>
          <div className="p-6 flex flex-col gap-6">
            <h1 className="text-2xl font-bold">📊 Dados Monitorados</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TemperatureChart data={payloads} />
              <HumidityChart data={payloads} />
              {/* <PowerConsumptionChart data={payloads} /> */}
            </div>
            <SineChart data={payloads}/>
          </div>
          <table className="min-w-full border border-gray-300 rounded-md">
            <thead className="bg-gray-100 text-sm text-left">
              <tr>
                <th className="p-2">Timestamp</th>
                <th className="p-2">Temperatura</th>
                <th className="p-2">Umidade</th>
                <th className="p-2">Consumo</th>
              </tr>
            </thead>
            <tbody>
              {payloads.map((p) => (
                <tr key={p.id} className="border-t border-gray-200 hover:bg-gray-50">
                  <td className="p-2">{new Date(p.timestamp).toLocaleString()}</td>
                  <td className="p-2">{p.temperature ?? "-"}</td>
                  <td className="p-2">{p.humidity ?? "-"}</td>
                  <td className="p-2">{p.power_consumption ?? "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
