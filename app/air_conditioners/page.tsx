"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAirConditioners } from "@/lib/api/airConditioner";
import { AirConditioner } from "@/types/airConditioner";

export default function AirConditionerPage() {
  const [data, setData] = useState<AirConditioner[]>([]);
  const router = useRouter();

  useEffect(() => {
    getAirConditioners().then(setData);
  }, []);

  useEffect(()=>{
    console.log({data})
  },[data])

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Ar-Condicionados</h1>
      <ul className="space-y-2">
        {data.map((item) => (
          <li
            key={item.id}
            onClick={() => router.push(`/payloads/${item.id}`)}
            className="p-3 bg-gray-100 rounded cursor-pointer hover:bg-gray-200 transition"
          >
            {item.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
