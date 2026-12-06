import type { CSSProperties } from 'react';
import type { FleetSelectionProps, TruckPosition } from '../../types';

type FleetListProps = FleetSelectionProps & {
    sortBy?: 'truckId' | 'tripId' | 'routeId';
    direction?: 'asc' | 'desc';
};
type FleetListRowProps = {
    item: TruckPosition,
    isSelected: boolean;
    onClick: (id: string | null) => void;
}

const ROW_STYLE_DEFAULT: CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    width: '100%',
    padding: '8px 12px',
    textAlign: 'left',
    background: '#0f1216',
    color: '#dfe4ea',
    border: '1px solid #252b33',
    borderLeft: '4px solid #4ade80',
    cursor: 'pointer',
};

const ROW_STYLE_SELECTED: CSSProperties = {
    ...ROW_STYLE_DEFAULT,
    background: '#2a2410',
    color: '#ffffff',
    borderLeft: '4px solid #facc15',
    fontWeight: 700,
};

const FleetListRow = ({item, isSelected, onClick}: FleetListRowProps) => {
    const { truckId, status, speed } = item;

    return <button 
        onClick={() => onClick(truckId)}
        aria-current={isSelected}
        style={isSelected ? ROW_STYLE_SELECTED : ROW_STYLE_DEFAULT}
    >
        <span style={{fontWeight: 'bold'}}>{truckId}</span>
        <span>{status} - {speed} mph</span>
    </button>;
};

export const FleetList = ({
    positions,
    selectedTruckId,
    onSelectTruck,
    sortBy = 'truckId',
    direction = 'asc',
}: FleetListProps) => {

    const sorted = positions.toSorted((a, b) => {
        const result = (a[sortBy] ?? '').localeCompare(b[sortBy] ?? '');
        return direction === 'asc' ? result : -result;
    });

    return (<div className="fleet-list">
        {positions.length !== 0 ?
            <ul>
                {sorted.map((entry: TruckPosition) => (<li key={entry.truckId}><FleetListRow item={entry} onClick={onSelectTruck} isSelected={selectedTruckId === entry.truckId} /></li>))}
            </ul> : 'No fleet found.'
        }
    </div>);
};
