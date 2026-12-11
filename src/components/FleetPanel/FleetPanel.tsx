import { useEffect, useState } from "react";
import type { TruckPosition } from "../../types";
import { fetchFleet } from "../../lib/api";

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

    if (loading) return <p>loading...</p>;
    if (error) return <p>{error}<br /><button onClick={retry}>Try again</button></p>;
    return <div>
        {fleet.length === 0 
            ? <p>No Trucks</p> 
            : <ul>
                {fleet.map(({truckId, status, speed}) => <li key={truckId}>{truckId} · {status} · {speed} mph</li>)}
            </ul>}
    </div>
};