export interface PostPackage {
    ETA: Date,
    weight: number,
    fragile: Boolean,
    dispatchDate: Date,
    notes: string,
    userId: string,
    address: string,
    locationId: string,
    originId: string
}

export interface UpdatePackage {
    ETA: Date,
    weight: number,
    fragile: Boolean,
    dispatchDate: Date,
    notes: string,
    userId: string,
    addressId: string,
    statusId: string,
    locationId: string,
    originId: string
}

export interface GetPackage {
    ETA: Date,
    weight: number,
    dispatchDate: Date,
    notes: string,
    status: Status,
    destination: Location, // Here the re-use of location in address because it has the same parameters
    location: Location,
    origin: Location
}

interface Status {
    id: string,
    arrived: Boolean,
    canceled: Boolean,
    transit: Boolean
}

interface Location {
    id: string,
    name: string
}






export interface GetLocationData {
    locations: Locations,
    packages: Packages
}

interface Locations {
    id: string,
    name: string,
    location: Location,
    origin: Location
}

interface Packages {
    id: string,
    notes: string,
    destinationId: string,
    statusId: string
}






export interface SendPackage {
    notes: string,
    destinationId: string,
    statusId: string,
    status: string
}