import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Props = Promise<{ packageId: string }>;

// This method changes the location of the package to send it to the next post office
// it also has the option to change the status to canceled or arrived

export async function PUT(
    request: Request,
    { params }: { params: Props }
) {
    const body =  await request.json();

    const {
        notes,
        destinationId,
        statusId,
        status
    } = body;

    try {
        const { packageId } = await params;

        const updatedPackage = await prisma.Package.update({
            where: { id: packageId },
            data: {
                notes,
                destination: { connect: { id: destinationId } },
            }
        })

        if (status != null) {
            if (status == "arrived")
            {
                const packageStatus = await prisma.PackageStatus.update({
                    where: { id: statusId },
                    data: {
                        arrived: true,
                        transit: false
                    }
                })
            } else if (status == "canceled")
            {
                const packageStatus = await prisma.PackageStatus.update({
                    where: { id: statusId },
                    data: {
                        canceled: true,
                        transit: false
                    }
                })
            }
        }
        
        if (!packageId) {
            return NextResponse.json({ error: 'Package was not found' }, { status: 404 })
        }

        return NextResponse.json(updatedPackage, { status: 200 });
    } catch (error) {
        console.error("Error redirecting package:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}