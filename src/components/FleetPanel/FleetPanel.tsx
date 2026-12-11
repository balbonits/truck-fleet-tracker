import { useEffect, useState } from "react";
import type { TelemetryMessage, TruckPosition } from "../../types";
import { fetchFleet } from "../../lib/api";
const STREAM_URL = import.meta.env.VITE_FLEET_STREAM_URL ?? 'ws://localhost:8090';

export const FleetPanel = () => {
    const [fleet, setFleet] = useState<TruckPosition[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);


    const retry = () => {
        setError(null);
        setLoading(true);
        setAttempt((n) => n + 1);
    };

    useEffect(() => {
        let ignore = false;

        fetchFleet()
            .then((data) => {
                if (!ignore) {
                    setFleet(data);
                    setError(null);
                }
            })
            .catch((e) => {
                if (!ignore) setError(e instanceof Error ? e.message : 'Something went wrong');
            })
            .finally(() => {
                if (!ignore) setLoading(false);
            });
        return () => {
            ignore = true;
        };
    }, [attempt]);

    useEffect(() => {
        const ws = new WebSocket(STREAM_URL);

        ws.onmessage = (evt) => {
            
            const result = JSON.parse(evt.data) as TelemetryMessage;
            if (result.type === 'telemetry') {
                setFleet(result.positions);
            }
        };

        return() => ws.close();
    }, []);

    if (loading) return <p>loading...</p>;
    if (error) return <p>{error}<br /><button onClick={retry}>Try again</button></p>;
    return <div>
        {fleet.length === 0 
            ? <p>No Trucks</p> 
            : <ul>
                {fleet.map(({truckId, status, speed, currentLocation}) => <li key={truckId}>
                        {truckId} · {status} · {speed} mph · {currentLocation.lat.toFixed(4)}
                </li>)}
            </ul>}
    </div>
};