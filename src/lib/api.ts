import type { TruckPosition } from '../types';

const API_URL = import.meta.env.VITE_FLEET_API_URL ?? 'http://localhost:8090';

export const fetchFleet = async (): Promise<TruckPosition[]> => {
  const res = await fetch(`${API_URL}/fleet`);
  if (!res.ok) throw new Error(`Server error (${res.status})`);
  return res.json();
};