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

        const packge = await prisma.package.findUnique({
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
    const { packageId } = await params;

    try {
        const pkg = await prisma.package.findUnique({
        where: { id: packageId },
        select: { statusId: true },
    });

    if (!pkg) throw new Error("Package not found");

    await prisma.packageStatus.update({
        where: { id: pkg.statusId },
        data: {
        arrived: false,
        transit: false,
        canceled: true,
        },
    });

        return NextResponse.json({ status: 201 });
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

        const deletedPackage =  await prisma.package.delete({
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