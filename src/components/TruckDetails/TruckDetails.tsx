import type { TruckPosition } from "../../types";

const TruckDetails = ({truck}: {truck: TruckPosition}) => {
    const { truckId, status, speed, currentLocation: {lat, lng} } = truck;
    return <div className="truck-details">
        <h4>{truckId}</h4>
        <p>
            Status: {status} <br />
            Speed: {speed} mph<br />
            Coordinates: {lat.toFixed(4)} x {lng.toFixed(4)}
        </p>
    </div>;
}

export default TruckDetails;