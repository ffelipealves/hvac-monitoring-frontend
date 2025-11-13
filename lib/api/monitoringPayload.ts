import api from "./client";


export async function getAirConditioners(params?: Record<string, string>) {
    const response = await api.get("/air-conditioner/search", { params });
    return response.data.items;
}

export async function getMonitoringPayloadsByAirConditioner(
    airConditionerId: number,
    page = 1,
    size = 50
) {
    const response = await api.get(
        `/monitoring-payload/search?air_conditioner_id=${airConditionerId}&page=${page}&size=${size}`
    );

    return response.data.items;
}
