import { WebSocketServer, WebSocket } from 'ws';
import type { TruckPosition, TelemetryMessage } from '../src/types';

const trucks: TruckPosition[] = [
    { truckId: 'truck-001', status: 'moving', currentLocation: { lat: 34.05, lng: -118.24 }, heading: 90, speed: 60, ts: Date.now() },
    { truckId: 'truck-002', status: 'idle', currentLocation: { lat: 37.77, lng: -122.42 }, heading: 180, speed: 0, ts: Date.now() },
    { truckId: 'truck-003', status: 'stopped', currentLocation: { lat: 41.88, lng: -87.63 }, heading: 270, speed: 0, ts: Date.now() },
];

const wss = new WebSocketServer({ port: 8090 });   // start listening

wss.on('connection', (socket) => {                  // someone connected
  socket.send('connected to WS.')     // → send them a message
  socket.on('close', () => { 
    console.log('disconnected to WS.');
  })  // → they left
});

let seq = 0;

setInterval(() => {
  for(const truck of trucks) {
    if (truck.status === 'moving') {
      truck.currentLocation.lat += (Math.random() - 0.5) * 0.02;
      truck.currentLocation.lng += (Math.random() - 0.5) * 0.02;
    }
    truck.ts = Date.now();
  }
  seq++;
  const message: TelemetryMessage = { type: 'telemetry', seq, ts: Date.now(), positions: trucks };
  const text = JSON.stringify(message);

  for (const client of wss.clients) {
    if (client.readyState === WebSocket.OPEN) client.send(text);
  }
}, 100);