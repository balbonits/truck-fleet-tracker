import { WebSocketServer, WebSocket } from 'ws';
import type { Coordinates, Route, TruckPosition, TelemetryMessage } from '../src/types';

const PORT = Number(process.env.PORT || 8090);
const TICK_MS = Number(process.env.TICK_MS || 100);

const routes: Pick<Route, 'id' | 'name' | 'path'>[] = [
    { id: 'i40', name: 'I-40', path: [
        { lat: 35.08, lng: -106.65 }, { lat: 35.2, lng: -101.83 }, { lat: 35.47, lng: -97.52 } ] },
    { id: 'i10', name: 'I-10', path: [
        { lat: 34.05, lng: -118.24 }, { lat: 33.45, lng: -112.07 }, { lat: 32.22, lng: -110.97 } ] },
    { id: 'i95', name: 'I-95', path: [
        { lat: 40.71, lng: -74.0 }, { lat: 39.95, lng: -75.17 }, { lat: 38.9, lng: -77.04 } ] },    
];

type FakeTruck = {
    id: string;
    routeId: string;
    progress: number;
    speed: number;
};

const trucks: FakeTruck[] = Array.from({ length: 30 }, (_, index) => ({
    id: `truck-${String(index + 1).padStart(3, '0')}`,
    routeId: routes[index % routes.length].id,
    progress: Math.random(),
    speed: 55 + Math.random() * 20, // mph
}));
// the point that's `fraction` of the way along a route's path
const getPointOnRoute = (path: Coordinates[], fraction: number): Coordinates => {
    const scaled = fraction * (path.length - 1);
    const segment = Math.min(Math.floor(scaled), path.length - 2);
    const segmentFraction = scaled - segment;
    const start = path[segment];
    const end = path[segment + 1];
    return {
        lat: start.lat + (end.lat - start.lat) * segmentFraction,
        lng: start.lng + (end.lng - start.lng) * segmentFraction,
    };
};
// direction of travel in degrees, 0 = north
const getHeading = (from: Coordinates, to: Coordinates): number =>
    (Math.atan2(to.lng - from.lng, to.lat - from.lat) * 180 / Math.PI + 360) % 360;
let seq = 0;
// move every truck a little and build one message
const nextBatch = (): TelemetryMessage => {
    const positions: TruckPosition[] = trucks.map((truck) => {
        const route = routes.find((r) => r.id === truck.routeId)!;
        const from = getPointOnRoute(route.path, truck.progress);
        truck.progress = (truck.progress + 0.0005) % 1;
        const to = getPointOnRoute(route.path, truck.progress);
        return {
            truckId: truck.id,
            routeId: route.id,
            status: 'moving',
            currentLocation: to,
            heading: getHeading(from, to),
            speed: Math.round(truck.speed),
            ts: Date.now(),
        };
    });
    seq += 1;
    return { type: 'telemetry', seq, ts: Date.now(), positions };
};
const wss = new WebSocketServer({ port: PORT });
setInterval(() => {
    const batch = JSON.stringify(nextBatch()); // stringify once, send to everyone
    wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) client.send(batch);
    });
}, TICK_MS);

console.log(`telemetry on ws://localhost:${PORT}`);