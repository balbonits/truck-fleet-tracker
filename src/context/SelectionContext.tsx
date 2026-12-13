import { createContext, useContext, useState, type ReactNode } from "react";

type Selection = {
    selectedTruckId: string | null;
    setSelectedTruckId: (id: string | null) => void;
};

// context
const SelectionContext = createContext<Selection | null>(null);

// provider
export const SelectionProvider = ({children}: {children: ReactNode}) => {
    const [selectedTruckId, setSelectedTruckId] = useState<string | null>(null);

    return (<SelectionContext.Provider value={{ selectedTruckId, setSelectedTruckId }}>
        {children}
    </SelectionContext.Provider>);
};

export const useSelection = () => {
    const ctx = useContext(SelectionContext);

    if (!ctx) throw new Error('useSelection must be used inside SelectionProvider');

    return ctx;
};
