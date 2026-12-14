import { FleetPanel } from './components/FleetPanel/FleetPanel';

import './App.css';
import Header from './components/Header/Header';

export const App = () => {
    return <main className="app">
        <Header />
        <FleetPanel />
    </main>;
};

export default App;
