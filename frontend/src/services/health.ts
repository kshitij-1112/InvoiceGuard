import { apiRequest } from './api'
import type { HealthResponse } from '../types/health'

export function getApiHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/api/v1/health')
}
