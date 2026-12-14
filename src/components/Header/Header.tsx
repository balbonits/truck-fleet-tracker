import { useSelection } from "../../context/SelectionContext";

const Header = () => {
    const { selectedTruckId, setSelectedTruckId } = useSelection();

    return <header>
        <h1>Truck Fleet Tracker</h1>
        <p>Selected: {selectedTruckId ?? 'none'}</p>
        {selectedTruckId && <button onClick={() => setSelectedTruckId(null)}>Clear</button>}
    </header>
};

export default Header;