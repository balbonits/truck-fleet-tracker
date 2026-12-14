import { create } from 'zustand';

type SelectionStore = {
    selectedTruckId: string | null;
    setSelectedTruckId: (id: string | null) => void;
};

export const useSelectionStore = create<SelectionStore>()((set) => ({
    selectedTruckId: null,
    setSelectedTruckId: (id) => set({selectedTruckId: id}),
}));