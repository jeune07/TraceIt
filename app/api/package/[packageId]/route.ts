import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Props = Promise<{ packageId: string }>;

// this method get the package upon request from the user using the id from the package

export async function GET(
    request: Request,
    { params }: { params: Props }
) {    
    try {
        const { packageId } = await params;

        const packge = await prisma.Package.findUnique({
            where: { id: packageId },
            select: {
                ETA: true,
                weight: true,
                dispatchDate: true,
                notes: true,
                status: true,
                destination: true,
                location: true,
                origin: true
            }
        })
        
        if (!packageId) {
            return NextResponse.json({ error: 'Package was not found' }, { status: 404 })
        }

        return NextResponse.json(packge);
    } catch (error) {
        console.error("Error fetching package:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// this method updates the package, this is done by a post office worker


export async function PUT(
    request: Request,
    { params }: { params: Props }
) {
    const body =  await request.json();

    const {
        ETA,
        weight,
        fragile,
        dispatchDate,
        notes,
        userId,
        addressId,
        statusId,
        locationId,
        originId
    } = body;

    try {
        const { packageId } = await params;

        const updatedPackage = await prisma.Package.update({
            where: { id: packageId },
            data: {
                ETA,
                weight,
                fragile,
                dispatchDate,
                notes,
                user: { connect: { id: userId } },
                status: { connect: { id: statusId } },
                destination: { connect: { id: addressId } },
                location: { connect: { id: locationId } },
                origin: { connect: { id: originId } }
            }
        })
        
        if (!packageId) {
            return NextResponse.json({ error: 'Package was not found' }, { status: 404 })
        }

        return NextResponse.json(updatedPackage, { status: 200 });
    } catch (error) {
        console.error("Error editing package:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}


// this method deletes the package, this is done by a post office worker

export async function DELETE(
    request: Request,
    { params }: { params: Props }
) {
    try {
        const { packageId } = await params;

        const deletedPackage =  await prisma.Package.delete({
            where: { id: packageId },
        })

        return NextResponse.json(
            { message: "Package deleted", Package: deletedPackage }, { status: 200 }
        )
    } catch (error) {
        console.error("Error deleting package:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}