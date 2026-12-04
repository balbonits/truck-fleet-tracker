import { useEffect, useRef, useState } from "react";
import type { TelemetryMessage, TruckPosition } from "../types";

const isTelemetryMessage = (data: unknown): data is TelemetryMessage => {
    if (typeof data !== "object" || data === null) return false;

    const message = data as Partial<TelemetryMessage>;
    return  message.type === "telemetry"
        && typeof message.seq === "number"
        && Array.isArray(message.positions);
};

export const useFleetStream = (url: string) => {
    const [positions, setPositions] = useState<TruckPosition[]>([]);
    const bufferRef = useRef(new Map<string, TruckPosition>());

    useEffect(() => {
        const ws = new WebSocket(url);

        let frameId = 0;
        const flush = () => {
            frameId = 0;
            setPositions(Array.from(bufferRef.current.values()));
        };

        ws.onmessage = (evt) => {
            let data: unknown;
                    
            try {
                data = JSON.parse(evt.data);
            } catch {
                return;
            }

            if (!isTelemetryMessage(data)) return;

            data.positions.forEach((position: TruckPosition) => {
                bufferRef.current.set(position.truckId, position);
            });

            if (!frameId) frameId = requestAnimationFrame(flush);
        };

        return () => {
            cancelAnimationFrame(frameId);
            ws.close();
        };        
    },[url]);

    return positions;
};