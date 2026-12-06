// common types
export type Country = 'USA' | 'Canada' | 'Mexico';
export type LocationType = 'depot' | 'home' | 'airport' | 'warehouse' | 'office' | 'other';

export type Coordinates = {
    lat: number;
    lng: number;
};

export type Location = {
    id: string;
    name: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: Country;
    phone: string;
    type: LocationType;
    coordinates: Coordinates;
};

export type Route = {
    id: string;
    name: string;
    description: string;
    path: Coordinates[];
    createdAt: number;
    updatedAt: number;
    createdBy: string;
    updatedBy: string;
};

// static types
export type TruckKind = 'semi' | 'box-truck' | 'van' | 'other';
export type TruckStatus = 'idle' | 'moving' | 'stopped' | 'offline';

export type Truck = {
    id: string;
    kind: TruckKind;
    make: string;
    model: string;
    year: number;
    mileage: number;
    createdAt: number;
    updatedAt: number;
    createdBy: string;
    updatedBy: string;
};

export type Driver = {
    id: string;
    firstName: string;
    lastName: string;
    licenseNumber: string;
    licenseClass: 'A' | 'B' | 'C';   // CDL class: A for semis, B/C for box trucks
    phone: string;
    email?: string;
    homeBaseId?: string;         // points to Location.id
    createdAt: number;
    updatedAt: number;
    createdBy: string;
    updatedBy: string;
};

export type TripStatus = 'planned' | 'in-progress' | 'completed' | 'canceled';

export type Trip = {
    id: string;
    truckId: string;          // points to Truck.id
    driverId: string;         // points to Driver.id
    routeId: string;          // points to Route.id
    originId: string;         // points to Location.id
    destinationId: string;    // points to Location.id
    status: TripStatus;
    scheduledStart: number;
    startedAt?: number;
    completedAt?: number;
    notes?: string;
    createdAt: number;
    updatedAt: number;
    createdBy: string;
    updatedBy: string;
};


// live tracking types

export type TruckPosition = {
    tripId?: string;      // points to Trip.id
    truckId: string;      // points to Truck.id
    status: TruckStatus;
    currentLocation: Coordinates;
    heading: number;      // degrees, 0 = north
    speed: number;        // mph
    routeId?: string;     // points to Route.id
    ts: number;           // ms timestamp of this reading
};

export type TelemetryMessage = {
    type: 'telemetry';
    seq: number;
    ts: number;
    positions: TruckPosition[];
};

export type FleetSelectionProps = {
    positions: TruckPosition[];
    selectedTruckId: string | null;
    onSelectTruck: (id: string | null) => void;
};