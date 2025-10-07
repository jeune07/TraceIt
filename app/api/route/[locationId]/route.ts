import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Props = Promise<{ locationId: string }>;

// this method gets the packages that are in the current location and also
// provides the list of the rest of the locations so that the post office
// worker can send the package to another office

export async function GET(
    request: Request,
    { params }: { params: Props }
) {
    try {
        const { locationId } = await params;

        const locations = await prisma.Location.findMany({
            where: { NOT: { id: locationId } },
            select: {
                id: true,
                name: true,
                location: true,
                origin: true
            }
        })

        const packages = await prisma.Package.findMany({
            where: { locationId: locationId },
            select: {
                id: true,
                notes: true,
                destinationId: true,
                statusId: true
            }
        })

        return NextResponse.json({ locations, packages }, { status: 200 });
    } catch (error) {
        console.error("Error fetching locations and packages:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}