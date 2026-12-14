import { FleetPanel } from './components/FleetPanel/FleetPanel';
import { SelectionProvider } from './context/SelectionProvider';

import './App.css';
import Header from './components/Header/Header';

export const App = () => {
    return <SelectionProvider>
    <main className="app">
        <Header />
        <FleetPanel />
    </main>
    </SelectionProvider>;
};

export default App;
