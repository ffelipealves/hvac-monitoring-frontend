// src/lib/api/airConditioner.ts
import api from "./client";
import { AirConditioner } from "@/types/airConditioner";

export async function getAirConditioners(params?: Record<string, string>) {
  const response = await api.get("/air-conditioner/search", { params });
  return response.data.items;
}

export async function getAirConditionerById(id: number): Promise<AirConditioner> {
  const response = await api.get(`/air-conditioner/${id}`);
  return response.data;
}
