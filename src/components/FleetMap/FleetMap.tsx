import { useEffect, useRef } from 'react';
import * as maplibregl from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { TruckPosition } from '../../types';

maplibregl.setWorkerUrl(workerUrl);

const MAP_STYLE = 'https://tiles.openfreemap.org/styles/dark';
// lower 48 states: [west, south], [east, north]
const US_BOUNDS: [[number, number], [number, number]] = [[-125, 24], [-66, 50]];

type FleetMapProps = { 
    positions: TruckPosition[];
    onSelectTruck: (id: string | null) => void;
    selectedTruckId: string | null;
};

export const FleetMap = ({ positions, onSelectTruck, selectedTruckId }: FleetMapProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<maplibregl.Map | null>(null);
    const onSelectTruckRef = useRef(onSelectTruck);


    useEffect(() => {
        onSelectTruckRef.current = onSelectTruck;
    });

    useEffect(() => {
        if (!containerRef.current) return;

        // map instance
        const map = new maplibregl.Map({
            container: containerRef.current,
            style: MAP_STYLE,
            bounds: US_BOUNDS,
            fitBoundsOptions: { padding: 20 },
        });

        map.addControl(new maplibregl.NavigationControl(), 'top-right');
        mapRef.current = map;

        map.on('load', () => {
            // map source
            map.addSource('trucks', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: [],
                }
            });

            // map design elements
            map.addLayer({
                id: 'truck-pins',
                type: 'circle',
                source: 'trucks',
                paint: {
                    'circle-radius': ['case', ['get', 'selected'], 9, 5],
                    'circle-color': ['case', ['get', 'selected'], '#facc15', '#4ade80'],
                    'circle-stroke-width': ['case', ['get', 'selected'], 2, 1],
                    'circle-stroke-color': '#0b0f13',
                },
                
            });

            // map events
            map.on('click', 'truck-pins', (evt) => {
                const feature = evt.features?.[0];
                
                if (!feature) return;

                onSelectTruckRef.current(feature.properties.truckId);
            });

            map.on('click', (evt) => {
                const hits = map.queryRenderedFeatures(evt.point, { layers: ['truck-pins'] });
                if (hits.length === 0) onSelectTruckRef.current(null);
            });

            map.on('mouseenter', 'truck-pins', () => {
                map.getCanvas().style.cursor = 'pointer';
            });
          
            map.on('mouseleave', 'truck-pins', () => {
                map.getCanvas().style.cursor = '';
            });
        });
        
        return () => {
            map.remove();
            mapRef.current = null;
        };
    }, []);

    useEffect(() => {
        const source = mapRef.current?.getSource<maplibregl.GeoJSONSource>('trucks');
        if (!source) return;

        source.setData({
            type: 'FeatureCollection',
            features: positions.map((position) => ({
                type: 'Feature' as const,
                geometry: {
                    type: 'Point' as const,
                    coordinates: [position.currentLocation.lng, position.currentLocation.lat],
                },
                properties: {
                    truckId: position.truckId,
                    status: position.status,
                    speed: position.speed,
                    selected: position.truckId === selectedTruckId
                }
            })),
        });
    },[positions, selectedTruckId]);

    return <div ref={containerRef} className="fleet-map" />;
};