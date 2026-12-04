import { useState } from 'react';

import { FleetMap } from './components';
import { useFleetStream } from './hooks';

import './App.css';

const WS_URL = import.meta.env.VITE_FLEET_STREAM_URL || 'ws://localhost:8090';

export const App = () => {
    const positions = useFleetStream(WS_URL);
    const [selectedTruckId, setSelectedTruckId] = useState<string | null>(null);

    return (
        <main className="app" style={{ position: 'relative' }}>
            {selectedTruckId && <div style={{ position: 'absolute', zIndex: 1, color: '#ffffff', padding: 8, backgroundColor: '#0f0f0f' }}>{selectedTruckId} selected.</div>}
            <FleetMap positions={positions} onSelectTruck={setSelectedTruckId} selectedTruckId={selectedTruckId} />
        </main>
    );
};

export default App;