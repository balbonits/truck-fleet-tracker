import { createContext, useContext } from "react";

export type Selection = {
    selectedTruckId: string | null;
    setSelectedTruckId: (id: string | null) => void;
};

// context
export const SelectionContext = createContext<Selection | null>(null);

export const useSelection = () => {
    const ctx = useContext(SelectionContext);

    if (!ctx) throw new Error('useSelection must be used inside SelectionProvider');

    return ctx;
};
