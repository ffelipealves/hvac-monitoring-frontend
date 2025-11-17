export interface MonitoringPayload {
  id: number;
  monitoring_unit_id: number;
  air_conditioner_id: number;
  timestamp: string;
  temperature?: number;
  humidity?: number;
  current?: [];
  voltage?: [];
  power_consumption?: number;
  extra_data?: Record<string, unknown>;
}
