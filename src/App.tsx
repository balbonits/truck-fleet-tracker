import { FleetPanel } from './components/FleetPanel/FleetPanel';
import { SelectionProvider } from './context/SelectionProvider';

import './App.css';

export const App = () => {
    return <SelectionProvider>
    <main className="app">
        <FleetPanel />
    </main>
    </SelectionProvider>;
};

export default App;
