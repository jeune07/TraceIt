export interface PostPackage {
    ETA: Date,
    weight: number,
    fragile: boolean,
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
    fragile: boolean,
    dispatchDate: Date,
    notes: string,
    userId: string,
    addressId: string,
    statusId: string,
    locationId: string,
    originId: string
}

export interface GetPackage {
    id: string,
    ETA: Date,
    weight: number,
    dispatchDate: Date,
    fragile: boolean,
    notes: string,
    status: Status,
    destination: Location, // Here the re-use of location in address because it has the same parameters
    location: Location,
    origin: Location
}

interface Status {
    id: string,
    arrived: boolean,
    canceled: boolean,
    transit: boolean
}

export interface GetPackages {
    id: string,
    ETA: Date,
    weight: number,
    dispatchDate: Date,
    fragile: boolean,
    notes: string,
    status: string,
    destination: string,
    location: Location,
    origin: Location
}

export interface GetPackagess {
    id: string,
    ETA: Date,
    weight: number,
    dispatchDate: Date,
    fragile: boolean,
    notes: string,
    status: string,
    destinationId: string,
    location: Location,
    origin: Location
    statusId: string
}

export interface Location {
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



export interface User {
    id: string,
    name: string,
    email: string
}