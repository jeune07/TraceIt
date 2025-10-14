import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

// This method creates a new package from one of the post offices

export async function POST(req: NextRequest) {
    const body =  await req.json();

    const {
        ETA,
        weight,
        fragile,
        dispatchDate,
        notes,
        userId,
        address,
        locationId,
        originId
    } = body;

    try {
        const newPackageStatus = await prisma.PackageStatus.create({
            data: {
                arrived: false,
                canceled: false,
                transit: true
            }
        });

        const newAddress = await prisma.Address.create({
            data: {
                name: address
            }
        });

        const newPackage = await prisma.Package.create({
            data: {
                ETA,
                weight,
                fragile,
                dispatchDate,
                notes,
                user: { connect: { id: userId } },
                status: { connect: { id: newPackageStatus.id } },
                destination: { connect: { id: newAddress.id } },
                location: { connect: { id: locationId } },
                origin: { connect: { id: originId } }
            }
        })

        return NextResponse.json(newPackage, { status: 201 })
    } catch (error) {
        console.error("Error creating package:", error);
        return NextResponse.json({ error: "Failed to create package" }, { status: 500 });
    }
}