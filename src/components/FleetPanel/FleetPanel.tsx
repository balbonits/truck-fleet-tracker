import { useEffect, useState, useId } from "react";
import { type TruckStatus, type TelemetryMessage, type TruckPosition } from "../../types";
import { fetchFleet } from "../../lib/api";
import TruckDetails from "../TruckDetails/TruckDetails";
import { useSelectionStore } from "../../stores/selectionStore";

const STREAM_URL = import.meta.env.VITE_FLEET_STREAM_URL ?? 'ws://localhost:8090';

type SortKey = 'truckId' | 'status' | 'speed' | 'heading';

// numbers subtract, anything else compares as text
const compare = (x: string | number, y: string | number) =>
    typeof x === 'number' && typeof y === 'number'
        ? x - y
        : String(x).localeCompare(String(y));

export const FleetPanel = () => {
    const [fleet, setFleet] = useState<TruckPosition[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);
    const [statusFilter, setStatusFilter] = useState<TruckStatus | 'all'>('all');
    const filterId = useId();
    const sortId = useId();
    const [sortBy, setSortBy] = useState<SortKey>('truckId');
    const selectedTruckId = useSelectionStore((s) => s.selectedTruckId);
    const setSelectedTruckId = useSelectionStore((s) => s.setSelectedTruckId);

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
        return () => ws.close();
    }, []);
    
    const keyDownHandler = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Escape') setSelectedTruckId(null);
    };


    const shown = statusFilter === 'all' ? fleet : fleet.filter(truck => truck.status === statusFilter);
    const sorted = shown.toSorted((a, b) => compare(a[sortBy], b[sortBy]));
    const selected = fleet.find((truck) => truck.truckId === selectedTruckId);

    if (loading) return <p>loading...</p>;
    if (error) return <p>{error}<br /><button onClick={retry}>Try again</button></p>;
    return <div onKeyDown={(e) => keyDownHandler(e)}>
        <span>
            <label htmlFor={filterId}>Status: </label>
            <select id={filterId} onChange={(ev) => setStatusFilter(ev.target.value as TruckStatus | 'all')} value={statusFilter}>
                <option value={'all'}>all</option>
                <option value={'idle'}>idle</option>
                <option value={'moving'}>moving</option>
                <option value={'stopped'}>stopped</option>
                <option value={'offline'}>offline</option>
            </select>
        </span>
        <span>
            <label htmlFor={sortId}>Sort by: </label>
            <select id={sortId} onChange={(ev) => setSortBy(ev.target.value as SortKey)} value={sortBy}>
                <option value={'truckId'}>truckId</option>
                <option value={'status'}>status</option>
                <option value={'speed'}>speed</option>
                <option value={'heading'}>heading</option>
            </select>
        </span>
        {sorted.length === 0 
            ? <p>No Trucks</p> 
            : <ul>
                {sorted.map(({truckId, status, speed, currentLocation}) => <li key={truckId} >
                        <button onClick={() => setSelectedTruckId(truckId)} aria-current={selectedTruckId === truckId}>
                            {truckId} · {status} · {speed} mph · {currentLocation.lat.toFixed(4)}
                        </button>
                </li>)}
            </ul>}
        {selected && <TruckDetails truck={selected} />}
    </div>
};