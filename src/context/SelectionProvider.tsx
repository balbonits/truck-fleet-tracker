import { useState, type ReactNode } from "react";
import { SelectionContext } from "./SelectionContext";

// provider
export const SelectionProvider = ({children}: {children: ReactNode}) => {
    const [selectedTruckId, setSelectedTruckId] = useState<string | null>(null);

    return (<SelectionContext.Provider value={{ selectedTruckId, setSelectedTruckId }}>
        {children}
    </SelectionContext.Provider>);
};
