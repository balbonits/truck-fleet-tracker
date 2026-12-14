import { useSelectionStore } from "../../stores/selectionStore";

const Header = () => {
    const selectedTruckId = useSelectionStore((s) => s.selectedTruckId);
    const setSelectedTruckId = useSelectionStore((s) => s.setSelectedTruckId);

    return <header>
        <h1>Truck Fleet Tracker</h1>
        <p>Selected: {selectedTruckId ?? 'none'}&nbsp;&nbsp;&nbsp;{selectedTruckId && <button onClick={() => setSelectedTruckId(null)}>Clear</button>}</p>
        
    </header>
};

export default Header;