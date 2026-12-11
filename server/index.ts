import { WebSocketServer, WebSocket } from 'ws';
import { createServer } from 'node:http';
import type { TruckPosition, TelemetryMessage } from '../src/types';

const trucks: TruckPosition[] = [
    { truckId: 'truck-001', status: 'moving', currentLocation: { lat: 34.05, lng: -118.24 }, heading: 90, speed: 60, ts: Date.now() },
    { truckId: 'truck-002', status: 'idle', currentLocation: { lat: 37.77, lng: -122.42 }, heading: 180, speed: 0, ts: Date.now() },
    { truckId: 'truck-003', status: 'stopped', currentLocation: { lat: 41.88, lng: -87.63 }, heading: 270, speed: 0, ts: Date.now() },
];

// setup endpoint
const server = createServer((req, res) => {
  if (req.method === 'GET' && req.url === '/fleet') {
    if (Math.random() < 0.2) {
      res.writeHead(500, { 'Access-Control-Allow-Origin': 'http://localhost:5173' });
      res.end();
      return;
    }
    res.writeHead(200, { 
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': 'http://localhost:5173',
    });
    res.end(JSON.stringify(trucks));
  } else {
    res.writeHead(404);
    res.end();
  }
});

const wss = new WebSocketServer({ server });   // use/listen to `server`
server.listen(8090, () => console.log('listening on 8090'));

wss.on('connection', (socket) => { // someone connected
  console.log('client connected to WS...'); // server console.log    
  socket.send(JSON.stringify({ type: 'connected to WS...' })); // → send them a message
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