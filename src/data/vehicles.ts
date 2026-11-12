import { fleet, Vehicle as FleetVehicle, VehicleCategory } from "./fleet";

export type { VehicleCategory };
export type Vehicle = FleetVehicle;
export const vehicles = fleet;
export { fleet };
