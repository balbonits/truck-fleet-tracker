/*
  Mock 1: Fleet Panel (Thu 12/10). Saved mid-mock when StackBlitz signed out.

  Build a panel that:

  1. Loads the fleet when it opens. Show "Loading..." while waiting.
  2. On failure, shows the error and a Try again button.
  3. Shows the trucks as a list or table: id, status, speed.
  4. Filters by status with a dropdown (All / idle / moving / stopped).
  5. Selects a truck when you click its row. The row is bold, and a line below says Selected: truck-002 · moving · 48 mph.
  6. Escape clears the selection.

  If you finish early: refresh the data every 5 seconds, and keep the list on screen if a refresh fails.
*/
import { useEffect, useState } from 'react';

type Truck = {
  truckId: string;
  status: 'idle' | 'moving' | 'stopped';
  speed: number;
};

const fakeFetchFleet = (): Promise<Truck[]> =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.2) reject(new Error('Network error'));
      else
        resolve([
          { truckId: 'truck-001', status: 'idle', speed: 0 },
          {
            truckId: 'truck-002',
            status: 'moving',
            speed: Math.round(Math.random() * 70),
          },
          {
            truckId: 'truck-003',
            status: 'moving',
            speed: Math.round(Math.random() * 70),
          },
          { truckId: 'truck-004', status: 'stopped', speed: 0 },
        ]);
    }, 500);
  });

const App = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fleet, setFleet] = useState([]);
  const [selectedTruck, setSelectedTruck] = useState<string | null>(null);

  const clearSelected = () => setSelectedTruck(null);

  const getFleet = async () => {
    try {
      const fleet = await fakeFetchFleet();
      setFleet(fleet);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
      setError(null);
    }
  };

  useEffect(() => {
    setLoading(true);
    getFleet();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') clearSelected();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return loading ? (
    <>Loading...</>
  ) : (
    <main>
      {error && (
        <p style={{ color: 'red' }}>
          {error}
          <br />
          <br />
          <button onClick={() => getFleet()}>Try Again</button>
        </p>
      )}
      {fleet.length > 0 && (
        <table>
          <thead>
            <tr onClick={() => {}}>
              <td>Truck (ID)</td>
              <td>Status</td>
              <td>Speed</td>
            </tr>
          </thead>
          <tbody>
            {fleet.map(({ truckId, status, speed }: Truck) => (
              <tr
                key={truckId}
                onClick={() => setSelectedTruck(truckId)}
                style={{
                  fontWeight: selectedTruck === truckId ? 'bold' : 'normal',
                }}
              >
                <td>{truckId}</td>
                <td>{status}</td>
                <td>{speed + 'mph'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </main>
  );
};

export default App;
